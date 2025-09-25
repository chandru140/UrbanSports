import { useState, useEffect } from "react";
import { CreditCard, Filter, BarChart3 } from "lucide-react";
import useTransactionData from "@hooks/admin/useTransactionData";
import TransactionSkeleton from "./TransactionSkeleton";
import TransactionFilters from "./TransactionFilters";
import TransactionTable from "./TransactionTable";
import useTransactionManagement from "@hooks/admin/useTransactionManagement.jsx";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { saveAs } from "file-saver";

const TransactionSection = () => {
  const { transactions, loading, error } = useTransactionData();
  const {
    filters,
    sortField,
    sortDirection,
    filteredAndSortedTransactions,
    handleFilterChange,
    toggleSort,
  } = useTransactionManagement(transactions);

  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // ----------------------------
  // Transaction Statistics
  // ----------------------------
  const stats = {
    totalTransactions: filteredAndSortedTransactions?.length || 0,
    totalAmount:
      filteredAndSortedTransactions?.reduce(
        (sum, t) => sum + (t.totalPrice || 0),
        0
      ) || 0,
    successfulTransactions:
      filteredAndSortedTransactions?.filter((t) => t.status === "completed")
        ?.length || 0,
    pendingTransactions:
      filteredAndSortedTransactions?.filter((t) => t.status === "pending")
        ?.length || 0,
  };

  // ----------------------------
  // CSV Export
  // ----------------------------
  const generateCSV = (transactions) => {
    if (!transactions.length) return "";

    const headers = [
      "ID",
      "Date",
      "User",
      "Turf",
      "Amount",
      "Status",
      "Payment Method",
      "Order ID",
      "Payment ID",
    ];

    const rows = transactions.map((t) => [
      t._id,
      new Date(t.createdAt).toLocaleString(),
      t.user?.name || "N/A",
      t.turf?.name || "N/A",
      t.totalPrice || 0,
      t.status || "N/A",
      t.payment?.method || "N/A",
      t.payment?.orderId || "N/A",
      t.payment?.paymentId || "N/A",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map(String).map((v) => `"${v.replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    return csvContent;
  };

  const handleDownloadCSV = () => {
    const csvData = generateCSV(filteredAndSortedTransactions);
    if (!csvData) return;

    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    saveAs(
      blob,
      `transactions_report_${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  // ----------------------------
  // PDF Export
  // ----------------------------
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Transaction Report", 14, 20);

    const columns = [
      { header: "ID", dataKey: "id" },
      { header: "Date", dataKey: "date" },
      { header: "User", dataKey: "user" },
      { header: "Turf", dataKey: "turf" },
      { header: "Amount", dataKey: "amount" },
      { header: "Status", dataKey: "status" },
      { header: "Payment Details", dataKey: "payment" }, // ✅ merged section
    ];

    const rows = filteredAndSortedTransactions.map((t) => ({
      id: t._id,
      date: new Date(t.createdAt).toLocaleString(),
      user: t.user?.name || "N/A",
      turf: t.turf?.name || "N/A",
      amount: t.totalPrice || 0,
      status: t.status || "N/A",
      payment: `Method: ${t.payment?.method || "N/A"}\nOrder: ${
        t.payment?.orderId || "N/A"
      }\nPayID: ${t.payment?.paymentId || "N/A"}`,
    }));

    autoTable(doc, {
      columns,
      body: rows,
      startY: 30,
      theme: "striped",
      styles: { fontSize: 7, cellPadding: 2 },
      headStyles: { fillColor: [34, 197, 94] }, // green header
      didDrawPage: (data) => {
        // ✅ Revenue Summary footer
        const totalRevenue = stats.totalAmount || 0;
        doc.setFontSize(10);
        doc.text(
          `Total Revenue: ₹${totalRevenue.toFixed(2)}`,
          data.settings.margin.left,
          doc.internal.pageSize.height - 10
        );
      },
    });

    doc.save(`transactions_report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  // ----------------------------
  // Loading State
  // ----------------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">
        <div className="container mx-auto p-4 pt-24">
          <TransactionSkeleton />
        </div>
      </div>
    );
  }

  // ----------------------------
  // Error State
  // ----------------------------
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-red-100 max-w-md w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Transaction Error
            </h2>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------
  // Main Section
  // ----------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">
      <div className="relative z-10 p-4 pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100 overflow-hidden">
            {/* Header Section */}
            <div className="p-8 bg-gradient-to-br from-green-50/50 to-emerald-50/50 border-b border-green-100">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-green-700">
                      Recent Transactions
                    </h2>
                    <p className="text-gray-600">
                      Showing {stats.totalTransactions} transactions
                    </p>
                  </div>
                </div>

                {/* Stats + Download */}
                <div className="flex items-center gap-4 bg-white rounded-xl px-6 py-3 shadow border">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">
                      {(
                        (stats.successfulTransactions / stats.totalTransactions) *
                          100 || 0
                      ).toFixed(1)}
                      %
                    </div>
                    <div className="text-xs text-gray-500">Success Rate</div>
                  </div>
                  <div className="w-px h-8 bg-gray-200"></div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-emerald-600">
                      ₹
                      {(
                        stats.totalAmount / stats.totalTransactions || 0
                      ).toFixed(0)}
                    </div>
                    <div className="text-xs text-gray-500">Avg Amount</div>
                  </div>

                  <button
                    onClick={handleDownloadCSV}
                    className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 transition"
                  >
                    CSV
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    className="px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700 transition"
                  >
                    PDF
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="mt-8 p-6 bg-white rounded-xl border shadow-inner">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <Filter className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Filter & Search
                  </h3>
                </div>
                <TransactionFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                />
              </div>
            </div>

            {/* Table */}
            <div className="p-8">
              <div className="bg-white rounded-xl shadow-inner border overflow-hidden">
                <TransactionTable
                  transactions={filteredAndSortedTransactions}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onSort={toggleSort}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionSection;
