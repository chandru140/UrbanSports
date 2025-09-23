import React from "react";
import Avatar from "react-avatar";
import { 
  ChevronUp, 
  ChevronDown, 
  User, 
  Calendar, 
  MapPin, 
  CreditCard, 
  Receipt, 
  DollarSign,
  TrendingUp,
  Eye
} from "lucide-react";

const TransactionTable = ({
  transactions,
  sortField,
  sortDirection,
  onSort,
}) => {
  const getSortIcon = (field) => {
    if (sortField === field) {
      return sortDirection === "asc" ? 
        <ChevronUp className="ml-2 h-4 w-4 text-green-600" /> : 
        <ChevronDown className="ml-2 h-4 w-4 text-green-600" />;
    }
    return null;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
          <Receipt className="w-12 h-12 text-gray-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-600 mb-2">No Transactions Found</h3>
        <p className="text-gray-500">No transactions match your current filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-green-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Enhanced Table Header */}
          <thead className="bg-gradient-to-r from-green-500 to-emerald-500">
            <tr>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <User className="w-4 h-4" />
                  User
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  className="flex items-center gap-2 text-white font-semibold hover:text-green-100 transition-colors duration-300"
                  onClick={() => onSort("createdAt")}
                >
                  <Calendar className="w-4 h-4" />
                  Date
                  {getSortIcon("createdAt")}
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <MapPin className="w-4 h-4" />
                  Turf
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <Receipt className="w-4 h-4" />
                  Order ID
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <CreditCard className="w-4 h-4" />
                  Payment ID
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  className="flex items-center gap-2 text-white font-semibold hover:text-green-100 transition-colors duration-300"
                  onClick={() => onSort("totalPrice")}
                >
                  <DollarSign className="w-4 h-4" />
                  Amount
                  {getSortIcon("totalPrice")}
                </button>
              </th>
              {/* <th className="px-6 py-4 text-center">
                <div className="flex items-center justify-center gap-2 text-white font-semibold">
                  <Eye className="w-4 h-4" />
                  Actions
                </div>
              </th> */}
            </tr>
          </thead>

          {/* Enhanced Table Body */}
          <tbody className="bg-white">
            {transactions.map((transaction, index) => (
              <tr 
                key={transaction._id}
                className={`border-b border-green-100 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300 group ${
                  index % 2 === 0 ? 'bg-white' : 'bg-green-25'
                }`}
              >
                {/* User Column */}
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Avatar 
                        name={transaction.user?.name || 'Unknown User'} 
                        size="44" 
                        round={true}
                        className="shadow-lg border-2 border-green-200 group-hover:border-green-300 transition-colors duration-300"
                      />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 group-hover:text-green-800 transition-colors">
                        {transaction.user?.name || 'Unknown User'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {transaction.user?.email || 'No email'}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Date Column */}
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">
                      {formatDate(transaction.createdAt)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(transaction.createdAt).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </td>

                {/* Turf Column */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-md">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">
                        {transaction.turf?.name || 'Unknown Turf'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {transaction.turf?.location || 'Unknown Location'}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Order ID Column */}
                <td className="px-6 py-4">
                  <div className="bg-gradient-to-r from-blue-100 to-cyan-100 px-3 py-2 rounded-lg border border-blue-200">
                    <span className="font-mono text-sm text-blue-800">
                      {transaction.payment?.orderId || 'N/A'}
                    </span>
                  </div>
                </td>

                {/* Payment ID Column */}
                <td className="px-6 py-4">
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-3 py-2 rounded-lg border border-purple-200">
                    <span className="font-mono text-sm text-purple-800">
                      {transaction.payment?.paymentId || 'N/A'}
                    </span>
                  </div>
                </td>

                {/* Amount Column */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-md">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-green-600">
                        {formatAmount(transaction.totalPrice)}
                      </span>
                      <div className="text-xs text-gray-500">
                        {transaction.payment?.method || 'Online'}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Actions Column */}
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer with Summary */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-t border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-green-700">
              <Receipt className="w-4 h-4" />
              <span className="font-semibold">
                {transactions.length} Transaction{transactions.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-green-700">
            <TrendingUp className="w-4 h-4" />
            <span className="font-semibold">
              Total: {formatAmount(transactions.reduce((sum, t) => sum + (t.totalPrice || 0), 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;