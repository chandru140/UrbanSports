import React from "react";
import { getEndTime } from "../../utils/dateUtils";
import { Sunrise, Sun, Sunset, Moon, Clock } from "lucide-react";

const DurationSelection = ({
  selectedStartTime,
  duration,
  handleDurationChange,
  isDurationAvailable,
}) => {
  // Define time slot categories
  const timeSlots = {
    morning: {
      label: "Morning Slots",
      icon: Sunrise,
      color: "from-orange-400 to-yellow-500",
      bgColor: "from-orange-50 to-yellow-50",
      durations: [1, 2],
      timeRange: "6:00 AM - 12:00 PM"
    },
    afternoon: {
      label: "Afternoon Slots",
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      durations: [1, 2, 3],
      timeRange: "12:00 PM - 5:00 PM"
    },
    evening: {
      label: "Evening Slots",
      icon: Sunset,
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      durations: [1, 2, 3, 4],
      timeRange: "5:00 PM - 8:00 PM"
    },
    night: {
      label: "Night Slots",
      icon: Moon,
      color: "from-blue-500 to-purple-600",
      bgColor: "from-blue-50 to-purple-50",
      durations: [1, 2, 3],
      timeRange: "8:00 PM - 11:00 PM"
    },
    midnight: {
      label: "Midnight Slots",
      icon: Clock,
      color: "from-purple-600 to-indigo-700",
      bgColor: "from-purple-50 to-indigo-50",
      durations: [1, 2],
      timeRange: "11:00 PM - 6:00 AM"
    }
  };

  // Function to determine which time slot the selected start time belongs to
  const getCurrentTimeSlot = () => {
    if (!selectedStartTime) return null;
    
    const time = selectedStartTime.split(':');
    const hours = parseInt(time[0]);
    
    if (hours >= 6 && hours < 12) return 'morning';
    if (hours >= 12 && hours < 17) return 'afternoon';
    if (hours >= 17 && hours < 20) return 'evening';
    if (hours >= 20 && hours < 23) return 'night';
    return 'midnight';
  };

  const currentSlot = getCurrentTimeSlot();
  const currentSlotData = currentSlot ? timeSlots[currentSlot] : null;

  if (!selectedStartTime) {
    return (
      <div className="mt-10 bg-gradient-to-br from-white/90 via-green-50/90 to-emerald-50/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 animate-fadeIn">
        <div className="text-center">
          <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-600 mb-4">Select a Time Slot First</h3>
          <p className="text-gray-500">Choose your preferred start time to see available durations</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-6">
      {/* Time Slot Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {Object.entries(timeSlots).map(([key, slot]) => {
          const Icon = slot.icon;
          const isActive = key === currentSlot;
          
          return (
            <div
              key={key}
              className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${
                isActive 
                  ? `bg-gradient-to-br ${slot.bgColor} border-2 shadow-lg scale-105` 
                  : 'bg-white/60 border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className={`w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center ${
                  isActive ? `bg-gradient-to-r ${slot.color}` : 'bg-gray-200'
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <div className={`text-xs font-medium ${isActive ? 'text-gray-800' : 'text-gray-500'}`}>
                  {slot.label.split(' ')[0]}
                </div>
                <div className={`text-xs ${isActive ? 'text-gray-600' : 'text-gray-400'}`}>
                  {slot.timeRange.split(' - ')[0]}
                </div>
              </div>
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-xl animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Duration Selection */}
      <div className={`bg-gradient-to-br from-white/95 ${currentSlotData?.bgColor || 'via-green-50/90 to-emerald-50/90'} backdrop-blur-sm rounded-2xl shadow-lg p-6 animate-fadeIn`}>
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {currentSlotData && (
            <>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r ${currentSlotData.color} shadow-lg`}>
                <currentSlotData.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 animate-slideIn">
                  {currentSlotData.label}
                </h3>
                <p className="text-sm text-gray-600">{currentSlotData.timeRange}</p>
              </div>
            </>
          )}
        </div>

        {/* Duration Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(currentSlotData?.durations || [1, 2, 3, 4]).map((hours) => {
            const available = isDurationAvailable(selectedStartTime, hours);
            const isSelected = duration === hours;

            return (
              <button
                key={hours}
                type="button"
                onClick={() => handleDurationChange(hours)}
                disabled={!available}
                className={`
                  relative px-6 py-4 rounded-xl font-semibold transition-all duration-300 border-2 shadow-md group
                  ${isSelected 
                    ? `bg-gradient-to-r ${currentSlotData?.color || 'from-green-500 to-emerald-500'} text-white border-transparent scale-105 shadow-xl` 
                    : available
                      ? "bg-white/80 text-gray-800 border-gray-200 hover:border-gray-400 hover:scale-105 hover:shadow-lg"
                      : "opacity-40 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
                  }
                `}
                tabIndex={available ? 0 : -1}
                aria-pressed={isSelected}
              >
                {/* Selected Highlight */}
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl animate-pulse"></div>
                )}

                {/* Button Inner Content */}
                <div className="relative z-10">
                  <div className="text-lg font-bold mb-1">
                    {hours} Hour{hours > 1 ? "s" : ""}
                  </div>
                  <div className={`text-sm transition-colors ${
                    isSelected 
                      ? 'text-white/90' 
                      : available 
                        ? 'text-gray-600 group-hover:text-gray-800' 
                        : 'text-gray-400'
                  }`}>
                    {selectedStartTime} → {getEndTime(selectedStartTime, hours)}
                  </div>
                  
                  {/* Availability indicator */}
                  <div className={`mt-2 text-xs font-medium ${
                    isSelected 
                      ? 'text-white/80' 
                      : available 
                        ? 'text-green-600' 
                        : 'text-red-500'
                  }`}>
                    {available ? '✓ Available' : '✗ Not Available'}
                  </div>
                </div>

                {/* Decorative elements for active slot */}
                {isSelected && currentSlotData && (
                  <div className="absolute top-2 right-2">
                    <currentSlotData.icon className="w-4 h-4 text-white/60" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Time Slot Information */}
        {currentSlotData && (
          <div className={`mt-6 p-4 bg-gradient-to-r ${currentSlotData.bgColor} rounded-xl border border-gray-200`}>
            <div className="flex items-center gap-3">
              <currentSlotData.icon className="w-5 h-5 text-gray-700" />
              <div>
                <div className="font-medium text-gray-800">
                  Selected: {currentSlotData.label}
                </div>
                <div className="text-sm text-gray-600">
                  Available durations: {currentSlotData.durations.join(', ')} hour{currentSlotData.durations.length > 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>
        )}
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