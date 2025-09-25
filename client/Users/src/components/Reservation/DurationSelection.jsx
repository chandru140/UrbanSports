import React from "react";
import { getEndTime } from "../../utils/dateUtils";

const DurationSelection = ({
  selectedStartTime,
  duration,
  handleDurationChange,
  isDurationAvailable,
}) => {
  // Define durations in hours (customize if needed)
  const durations = [1, 2, 3 , 4 ];

  return (
    <div className="mt-10 bg-gradient-to-br from-white/90 via-green-50/90 to-emerald-50/90 
                    backdrop-blur-sm rounded-2xl shadow-lg p-6 animate-fadeIn">
      {/* Animated Title */}
      <h3 className="text-2xl font-bold text-green-700 mb-6 text-center animate-slideIn">
        ⏳ Select Duration
      </h3>
      
      {/* Duration Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        {durations.map((hours) => {
          const available = isDurationAvailable(selectedStartTime, hours);
          const isSelected = duration === hours;

          return (
            <button
              key={hours}
              type="button"
              onClick={() => handleDurationChange(hours)}
              disabled={!available}
              className={`
                flex-1 px-6 py-4 rounded-xl font-semibold transition-all duration-300
                border-2 shadow-md relative group
                ${
                  isSelected
                    ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-500 scale-105 shadow-xl"
                    : "bg-white/80 text-gray-800 border-green-200 hover:border-green-400 hover:scale-105 hover:shadow-lg"
                }
                ${!available ? "opacity-40 cursor-not-allowed" : ""}
              `}
              tabIndex={available ? 0 : -1}
              aria-pressed={isSelected}
            >
              {/* Selected Highlight */}
              {isSelected && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-xl animate-pulse"></div>
              )}

              {/* Button Inner Content */}
              <div className="relative z-10">
                <div className="text-lg font-semibold">
                  {hours} hour{hours > 1 ? "s" : ""}
                </div>
                <div className="text-sm text-gray-700 group-hover:text-green-700 transition-colors">
                  {selectedStartTime} → {getEndTime(selectedStartTime, hours)}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(.25, .8, .25, 1);
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.7s cubic-bezier(.25, .8, .25, 1);
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
        .animate-pulse {
          animation: pulse 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default DurationSelection;
