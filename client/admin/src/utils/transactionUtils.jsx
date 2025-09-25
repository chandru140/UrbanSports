import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// --- Calculate Statistics ---
export const calculateStats = (transactions = []) => {
  const totalTransactions = transactions.length;
  const totalAmount = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
  const successfulTransactions = transactions.filter(t => t.status === 'completed').length;
  const pendingTransactions = transactions.filter(t => t.status === 'pending').length;

  return {
    totalTransactions,
    totalAmount,
    successfulTransactions,
    pendingTransactions,
  };
};

// --- Generate CSV ---
export const generateCSV = (transactions = []) => {
  if (!transactions.length) return "";
  const headers = ["ID", "Date", "User", "Amount", "Status", "Method"];
  const rows = transactions.map(t => [
    t._id,
    new Date(t.createdAt).toLocaleString(),
    t.user?.name || "N/A",
    t.amount,
    t.status,
    t.paymentMethod || "N/A",
  ]);
  return [
    headers.join(","),
    ...rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
};

// --- Generate PDF ---
export const generatePDF = (transactions = []) => {
  const doc = new jsPDF();
  doc.text("Transaction Report", 14, 20);

  const columns = [
    { header: "Date", dataKey: "date" },
    { header: "User", dataKey: "user" },
    { header: "Amount", dataKey: "amount" },
    { header: "Status", dataKey: "status" },
    { header: "Method", dataKey: "method" },
  ];

  const body = transactions.map(t => ({
    date: new Date(t.createdAt).toLocaleString(),
    user: t.user?.name || "N/A",
    amount: `₹${t.amount.toFixed(2)}`,
    status: t.status,
    method: t.paymentMethod || "N/A",
  }));

  autoTable(doc, {
    columns,
    body,
    startY: 30,
    theme: 'striped',
    styles: { fontSize: 8 },
  });

  doc.save(`transactions_report_${new Date().toISOString().slice(0, 10)}.pdf`);
};