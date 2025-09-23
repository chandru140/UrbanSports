import React from "react";
import { Search, DollarSign, Calendar, Filter, X } from "lucide-react";

const TransactionFilters = ({ filters, onFilterChange }) => {
  const hasActiveFilters = filters.search || filters.minAmount || filters.maxAmount || filters.startDate || filters.endDate;

  const clearAllFilters = () => {
    const clearEvent = {
      target: { name: 'clear', value: '' }
    };
    onFilterChange(clearEvent);
  };

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h4 className="text-lg font-semibold text-gray-800">Advanced Filters</h4>
          {hasActiveFilters && (
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              Active
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {/* Search Filter */}
        <div className="group relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Transactions
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
            <input
              type="text"
              placeholder="Search..."
              name="search"
              value={filters.search}
              onChange={onFilterChange}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-green-200 rounded-xl text-gray-700 placeholder-gray-400 focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300 hover:border-green-300"
            />
          </div>
        </div>

        {/* Min Amount Filter */}
        <div className="group relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Amount
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-emerald-500" />
            <input
              type="number"
              placeholder="Min Amount"
              name="minAmount"
              value={filters.minAmount}
              onChange={onFilterChange}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-xl text-gray-700 placeholder-gray-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 focus:outline-none transition-all duration-300 hover:border-emerald-300"
            />
          </div>
        </div>

        {/* Max Amount Filter */}
        <div className="group relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maximum Amount
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-lime-500" />
            <input
              type="number"
              placeholder="Max Amount"
              name="maxAmount"
              value={filters.maxAmount}
              onChange={onFilterChange}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-lime-200 rounded-xl text-gray-700 placeholder-gray-400 focus:border-lime-400 focus:ring-4 focus:ring-lime-100 focus:outline-none transition-all duration-300 hover:border-lime-300"
            />
          </div>
        </div>

        {/* Start Date Filter */}
        <div className="group relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-teal-500" />
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={onFilterChange}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-teal-200 rounded-xl text-gray-700 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 focus:outline-none transition-all duration-300 hover:border-teal-300"
            />
          </div>
        </div>

        {/* End Date Filter */}
        <div className="group relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-600" />
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={onFilterChange}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-green-200 rounded-xl text-gray-700 focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300 hover:border-green-300"
            />
          </div>
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-3">
        <div className="text-sm font-medium text-gray-700 flex items-center gap-2 py-2">
          <Filter className="w-4 h-4" />
          Quick Filters:
        </div>
        
        {[
          { label: 'Today', type: 'date', value: 'today' },
          { label: 'This Week', type: 'date', value: 'week' },
          { label: 'This Month', type: 'date', value: 'month' },
          { label: 'High Value (₹10k+)', type: 'amount', value: '10000' },
          { label: 'Medium (₹1k-10k)', type: 'amount', value: '1000-10000' }
        ].map((quickFilter, index) => (
          <button
            key={index}
            onClick={() => {
              const today = new Date();
              let event = { target: {} };
              
              if (quickFilter.type === 'date') {
                if (quickFilter.value === 'today') {
                  event.target = { name: 'startDate', value: today.toISOString().split('T')[0] };
                } else if (quickFilter.value === 'week') {
                  const weekAgo = new Date(today.setDate(today.getDate() - 7));
                  event.target = { name: 'startDate', value: weekAgo.toISOString().split('T')[0] };
                } else if (quickFilter.value === 'month') {
                  const monthAgo = new Date(today.setMonth(today.getMonth() - 1));
                  event.target = { name: 'startDate', value: monthAgo.toISOString().split('T')[0] };
                }
              } else if (quickFilter.type === 'amount') {
                if (quickFilter.value === '10000') {
                  event.target = { name: 'minAmount', value: '10000' };
                } else if (quickFilter.value === '1000-10000') {
                  onFilterChange({ target: { name: 'minAmount', value: '1000' } });
                  event.target = { name: 'maxAmount', value: '10000' };
                }
              }
              
              onFilterChange(event);
            }}
            className="px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-full text-sm font-medium hover:from-green-200 hover:to-emerald-200 hover:scale-105 transition-all duration-300 border border-green-200 hover:border-green-300"
          >
            {quickFilter.label}
          </button>
        ))}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <h5 className="text-sm font-semibold text-green-800">Active Filters:</h5>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.search && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-200 text-green-800 rounded-full text-xs font-medium">
                Search: "{filters.search}"
                <button onClick={() => onFilterChange({ target: { name: 'search', value: '' } })}>
                  <X className="w-3 h-3 hover:text-red-600" />
                </button>
              </span>
            )}
            {filters.minAmount && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-200 text-emerald-800 rounded-full text-xs font-medium">
                Min: ₹{filters.minAmount}
                <button onClick={() => onFilterChange({ target: { name: 'minAmount', value: '' } })}>
                  <X className="w-3 h-3 hover:text-red-600" />
                </button>
              </span>
            )}
            {filters.maxAmount && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-lime-200 text-lime-800 rounded-full text-xs font-medium">
                Max: ₹{filters.maxAmount}
                <button onClick={() => onFilterChange({ target: { name: 'maxAmount', value: '' } })}>
                  <X className="w-3 h-3 hover:text-red-600" />
                </button>
              </span>
            )}
            {filters.startDate && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-teal-200 text-teal-800 rounded-full text-xs font-medium">
                From: {filters.startDate}
                <button onClick={() => onFilterChange({ target: { name: 'startDate', value: '' } })}>
                  <X className="w-3 h-3 hover:text-red-600" />
                </button>
              </span>
            )}
            {filters.endDate && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-200 text-green-800 rounded-full text-xs font-medium">
                To: {filters.endDate}
                <button onClick={() => onFilterChange({ target: { name: 'endDate', value: '' } })}>
                  <X className="w-3 h-3 hover:text-red-600" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionFilters;