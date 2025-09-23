import { useState, useEffect } from "react";
import { CreditCard, TrendingUp, Filter, BarChart3, DollarSign, Clock } from "lucide-react";
import useTransactionData from "@hooks/admin/useTransactionData";
import TransactionSkeleton from "./TransactionSkeleton";
import TransactionFilters from "./TransactionFilters";
import TransactionTable from "./TransactionTable";
import useTransactionManagement from "@hooks/admin/useTransactionManagement.jsx";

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

  // Calculate transaction statistics
  const stats = {
    totalTransactions: filteredAndSortedTransactions?.length || 0,
    totalAmount: filteredAndSortedTransactions?.reduce((sum, t) => sum + (t.amount || 0), 0) || 0,
    successfulTransactions: filteredAndSortedTransactions?.filter(t => t.status === 'completed')?.length || 0,
    pendingTransactions: filteredAndSortedTransactions?.filter(t => t.status === 'pending')?.length || 0
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg"></div>
        </div>
        <div className="container mx-auto p-4 pt-24">
          <TransactionSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center p-4">
        <div className="relative bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-red-100/50 max-w-md w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Transaction Error</h2>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
        <div className="absolute top-60 right-20 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-lime-100 rounded-full opacity-25 animate-pulse blur-lg" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-36 h-36 bg-green-200 rounded-full opacity-15 animate-pulse blur-xl" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Animated Grass Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grassPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10" stroke="#22c55e" strokeWidth="0.5" fill="none">
                <animate attributeName="d" dur="4s" repeatCount="indefinite" 
                  values="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10;M2,10 Q5,7 8,10 M4,10 Q7,5 10,10;M2,10 Q5,5 8,10 M4,10 Q7,3 10,10"/>
              </path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grassPattern)"/>
        </svg>
      </div>

      <div className="relative z-10 p-4 pt-24">
        <div className="max-w-7xl mx-auto">
        

          {/* Statistics Cards */}
          
            {/* {[
              {
                title: "Total Transactions",
                value: stats.totalTransactions,
                icon: BarChart3,
                gradient: "from-green-500 to-emerald-500",
                bgGradient: "from-green-50 to-emerald-50"
              },
              {
                title: "Total Amount",
                value: `₹${stats.totalAmount.toLocaleString()}`,
                icon: DollarSign,
                gradient: "from-emerald-500 to-teal-500",
                bgGradient: "from-emerald-50 to-teal-50"
              },
              {
                title: "Successful",
                value: stats.successfulTransactions,
                icon: TrendingUp,
                gradient: "from-lime-500 to-green-500",
                bgGradient: "from-lime-50 to-green-50"
              },
              {
                title: "Pending",
                value: stats.pendingTransactions,
                icon: Clock,
                gradient: "from-green-600 to-emerald-600",
                bgGradient: "from-green-50 to-emerald-50"
              }
            ].map((stat, index) => (
              <div
                key={index}
                className={`group relative transform hover:scale-105 transition-all duration-300 ${
                  animateCards ? 'animate-fadeInUp' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute -inset-1 bg-gradient-to-r ${stat.gradient} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500`}></div>
                <div className={`relative bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">
                    {stat.title}
                  </div>
                </div>
              </div>
            ))} */}
    

          {/* Main Transaction Panel */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
            
            <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100/50 overflow-hidden">
              {/* Top Gradient Bar */}
              
              {/* Header Section */}
              <div className="p-8 bg-gradient-to-br from-green-50/50 to-emerald-50/50 border-b border-green-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        Recent Transactions
                      </h2>
                      <p className="text-gray-600">
                        Showing {stats.totalTransactions} transactions
                      </p>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex items-center gap-6 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg border border-green-100">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">
                        {((stats.successfulTransactions / stats.totalTransactions) * 100 || 0).toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-500">Success Rate</div>
                    </div>
                    <div className="w-px h-8 bg-green-200"></div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-600">
                        ₹{(stats.totalAmount / stats.totalTransactions || 0).toFixed(0)}
                      </div>
                      <div className="text-xs text-gray-500">Avg Amount</div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Filters Section */}
                <div className="mt-8 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-green-100 shadow-inner">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-md">
                      <Filter className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">Filter & Search</h3>
                  </div>
                  
                  <TransactionFilters
                    filters={filters}
                    onFilterChange={handleFilterChange}
                  />
                </div>
              </div>

              {/* Enhanced Table Section */}
              <div className="p-8">
                <div className="bg-gradient-to-br from-white to-green-50/30 rounded-2xl shadow-inner border border-green-100 overflow-hidden">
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

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        /* Custom backdrop blur */
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .backdrop-blur-sm {
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
      `}</style>
    </div>
  );
};

export default TransactionSection;