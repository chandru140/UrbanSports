import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays, isSameDay } from "date-fns";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";

const DateSelection = ({ selectedDate, handleDateChange }) => {
  return (
    <div className="flex flex-col space-y-8 mb-8">
      {/* Date Picker Section */}
      <div className="relative group z-10">
        {/* Decoration */}
        <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
        <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-green-100/50 hover:shadow-xl transition-all duration-300">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Select Date
              </h3>
              <p className="text-sm text-gray-500">Choose your preferred booking date</p>
            </div>
          </div>

          {/* Date Picker Wrapper */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Booking Date
            </label>
            <div className="relative group/picker">
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl opacity-0 group-hover/picker:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center z-10">
                <Calendar className="absolute left-4 w-5 h-5 text-green-600 z-10 pointer-events-none" />
                <DatePicker
                  selected={selectedDate}
                  onChange={handleDateChange}
                  dateFormat="dd-MM-yyyy"
                  minDate={new Date()}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border-2 border-green-200 rounded-xl text-gray-700 font-medium placeholder-gray-400 focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300 hover:border-green-300"
                  placeholderText="Select a date"
                  popperClassName="custom-datepicker-popper"
                  todayButton="Today"
                  showPopperArrow={false}
                  calendarClassName="custom-calendar"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Badge Section */}
      <div className="relative group">
        {/* Decoration */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 rounded-2xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/95 via-green-50/50 to-emerald-50/50 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-green-100/50 hover:shadow-xl transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Clock className="w-5 h-5 text-green-600" />
            <h4 className="text-lg font-bold text-gray-700">Date Navigation</h4>
          </div>
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            {/* Prev Date Button */}
            <button
              className={`group/btn relative px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 w-full sm:w-auto flex items-center justify-center gap-2 ${
                isSameDay(selectedDate, new Date())
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-200'
                  : 'bg-white hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 text-gray-700 hover:text-green-700 border-2 border-green-200 hover:border-green-300 shadow-md hover:shadow-lg'
              }`}
              onClick={() => handleDateChange(addDays(selectedDate, -1))}
              disabled={isSameDay(selectedDate, new Date())}
            >
              <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${!isSameDay(selectedDate, new Date()) ? 'group-hover/btn:-translate-x-1' : ''}`} />
              PREV DATE
              {!isSameDay(selectedDate, new Date()) && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              )}
            </button>

            {/* Current Date Badge */}
            <div className="relative group/badge cursor-pointer transform hover:scale-110 transition-all duration-300 z-20">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-30 group-hover/badge:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="font-bold text-lg">
                    {format(selectedDate, "dd-MM-yyyy")}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 rounded-full opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>

            {/* Next Date Button */}
            <button
              className="group/btn relative px-6 py-3 bg-white hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 text-gray-700 hover:text-green-700 border-2 border-green-200 hover:border-green-300 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg w-full sm:w-auto flex items-center justify-center gap-2"
              onClick={() => handleDateChange(addDays(selectedDate, 1))}
            >
              NEXT DATE
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Quick Select Dates */}
          <div className="mt-6 pt-6 border-t border-green-100">
            <p className="text-sm text-gray-500 text-center mb-4">Quick Select</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[0, 1, 2, 3, 7].map((days) => {
                const quickDate = addDays(new Date(), days);
                const isSelected = isSameDay(selectedDate, quickDate);
                const label = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days === 7 ? 'Next Week' : `+${days} days`;
                return (
                  <button
                    key={days}
                    type="button"
                    onClick={() => handleDateChange(quickDate)}
                    className={`px-3 py-2 text-xs rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                      isSelected
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                        : 'bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 border border-green-200 hover:border-green-300'
                    }`}
                    aria-pressed={isSelected}
                    tabIndex={0}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* DatePicker Custom Styles */}
      <style jsx global>{`
        .custom-datepicker-popper {
          z-index: 9999;
        }
        .custom-calendar,
        .react-datepicker {
          border: 2px solid #bbf7d0;
          border-radius: 1rem;
          box-shadow: 0 20px 25px -5px rgba(34, 197, 94, 0.1), 0 10px 10px -5px rgba(34, 197, 94, 0.04);
          backdrop-filter: blur(12px);
          background: rgba(255,255,255,0.98);
        }
        .react-datepicker__header {
          background: linear-gradient(135deg, #10b981, #059669);
          border-bottom: 2px solid #bbf7d0;
          border-radius: 1rem 1rem 0 0;
          color: white;
          font-weight: 600;
        }
        .react-datepicker__current-month {
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
        }
        .react-datepicker__day-name {
          color: rgba(255, 255, 255, 0.9);
          font-weight: 600;
        }
        .react-datepicker__day {
          color: #374151;
          font-weight: 500;
          border-radius: 0.5rem;
          margin: 0.2rem;
          transition: all 0.2s ease;
        }
        .react-datepicker__day:hover {
          background: linear-gradient(135deg, #dcfce7, #bbf7d0);
          color: #065f46;
          transform: scale(1.1);
        }
        .react-datepicker__day--selected {
          background: linear-gradient(135deg, #10b981, #059669) !important;
          color: white !important;
          font-weight: 700;
          transform: scale(1.1);
          box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.3);
        }
        .react-datepicker__day--keyboard-selected {
          background: linear-gradient(135deg, #6ee7b7, #34d399);
          color: #065f46;
        }
        .react-datepicker__day--disabled {
          color: #d1d5db;
          cursor: not-allowed;
        }
        .react-datepicker__navigation {
          top: 1rem;
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          transition: all 0.2s ease;
        }
        .react-datepicker__navigation:hover {
          background: rgba(255,255,255,0.3);
          transform: scale(1.1);
        }
        .react-datepicker__navigation-icon::before {
          border-color: white;
          border-width: 2px 2px 0 0;
        }
        @media (max-width: 640px) {
          .react-datepicker {
            width: 100%;
            max-width: 320px;
          }
        }
      `}</style>
    </div>
  );
};

export default DateSelection;
