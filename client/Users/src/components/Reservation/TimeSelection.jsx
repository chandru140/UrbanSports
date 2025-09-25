import { parse, isAfter, addHours } from "date-fns";
import { motion } from "framer-motion";
import { Sunrise, Sun, Sunset, Moon, Clock } from "lucide-react";

const TimeSelection = ({
  availableTimes,
  selectedStartTime,
  handleTimeSelection,
  isTimeSlotBooked,
  timeSlots,
  duration,
}) => {
  // Define time slot categories
  const timeSlotCategories = {
    morning: {
      label: "Morning Slots",
      icon: Sunrise,
      color: "from-orange-400 to-yellow-500",
      bgColor: "from-orange-50 to-yellow-50",
      borderColor: "border-orange-200",
      hoverColor: "hover:from-orange-100 hover:to-yellow-100",
      timeRange: [6, 12], // 6 AM to 12 PM
      description: "Perfect for early birds"
    },
    afternoon: {
      label: "Afternoon Slots",
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      borderColor: "border-yellow-200",
      hoverColor: "hover:from-yellow-100 hover:to-orange-100",
      timeRange: [12, 17], // 12 PM to 5 PM
      description: "Peak activity hours"
    },
    evening: {
      label: "Evening Slots",
      icon: Sunset,
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      borderColor: "border-orange-300",
      hoverColor: "hover:from-orange-100 hover:to-red-100",
      timeRange: [17, 20], // 5 PM to 8 PM
      description: "Popular evening hours"
    },
    night: {
      label: "Night Slots",
      icon: Moon,
      color: "from-blue-500 to-purple-600",
      bgColor: "from-blue-50 to-purple-50",
      borderColor: "border-blue-200",
      hoverColor: "hover:from-blue-100 hover:to-purple-100",
      timeRange: [20, 23], // 8 PM to 11 PM
      description: "Cool night sessions"
    },
    midnight: {
      label: "Midnight Slots",
      icon: Clock,
      color: "from-purple-600 to-indigo-700",
      bgColor: "from-purple-50 to-indigo-50",
      borderColor: "border-purple-200",
      hoverColor: "hover:from-purple-100 hover:to-indigo-100",
      timeRange: [23, 6], // 11 PM to 6 AM (next day)
      description: "Late night options"
    }
  };

  // Function to categorize time into slots
  const categorizeTime = (timeStr) => {
    const time = parse(timeStr, "hh:mm a", new Date());
    const hours = time.getHours();

    for (const [key, category] of Object.entries(timeSlotCategories)) {
      const [start, end] = category.timeRange;
      if (key === 'midnight') {
        // Special case for midnight slots (11 PM to 6 AM)
        if (hours >= start || hours < end) return key;
      } else {
        if (hours >= start && hours < end) return key;
      }
    }
    return 'morning'; // Default fallback
  };

  // Group times by category
  const groupedTimes = availableTimes.reduce((acc, time) => {
    const category = categorizeTime(time);
    if (!acc[category]) acc[category] = [];
    acc[category].push(time);
    return acc;
  }, {});

  const isTimeSlotSelected = (time) => {
    if (!selectedStartTime || !duration) return false;
    const start = parse(selectedStartTime, "hh:mm a", new Date());
    const end = addHours(start, duration);
    const current = parse(time, "hh:mm a", new Date());
    return current >= start && current < end;
  };

  const isTimeSlotDisabled = (time) => {
    const closeTime = parse(timeSlots.closeTime, "hh:mm a", new Date());
    const currentTime = parse(time, "hh:mm a", new Date());
    return isAfter(currentTime, closeTime) || isTimeSlotBooked(time);
  };

  // Count stats for each category
  const getCategoryStats = (categoryTimes) => {
    if (!categoryTimes) return { total: 0, available: 0, booked: 0 };
    const total = categoryTimes.length;
    const available = categoryTimes.filter(time => !isTimeSlotDisabled(time)).length;
    const booked = total - available;
    return { total, available, booked };
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-green-700 tracking-wide mb-2">
          Select Your Preferred Time
        </h3>
        <p className="text-gray-600">Choose from available slots organized by time of day</p>
      </div>

      {/* Time Categories */}
      {Object.entries(timeSlotCategories).map(([categoryKey, category]) => {
        const categoryTimes = groupedTimes[categoryKey];
        if (!categoryTimes || categoryTimes.length === 0) return null;

        const stats = getCategoryStats(categoryTimes);
        const Icon = category.icon;

        return (
          <motion.div
            key={categoryKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`bg-gradient-to-br ${category.bgColor} backdrop-blur-sm rounded-2xl shadow-lg p-6 border-2 ${category.borderColor}`}
          >
            {/* Category Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r ${category.color} shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800">{category.label}</h4>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
              </div>
              
              {/* Stats */}
              <div className="text-right">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-green-600">{stats.available}</span> available
                </div>
                <div className="text-xs text-gray-500">
                  of {stats.total} slots
                </div>
              </div>
            </div>

            {/* Time Slots Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {categoryTimes.map((time, index) => {
                const selected = isTimeSlotSelected(time);
                const disabled = isTimeSlotDisabled(time);

                return (
                  <motion.button
                    key={time}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index * 0.05,
                      type: "spring",
                      stiffness: 300,
                      damping: 20
                    }}
                    whileHover={!disabled ? { scale: 1.05 } : {}}
                    whileTap={!disabled ? { scale: 0.95 } : {}}
                    onClick={() => !disabled && handleTimeSelection(time)}
                    disabled={disabled}
                    className={`
                      relative rounded-xl px-4 py-3 font-semibold text-sm transition-all duration-300 focus:outline-none border-2
                      ${
                        selected
                          ? `bg-gradient-to-r ${category.color} text-white shadow-lg border-transparent scale-105`
                          : disabled
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300"
                          : `bg-white ${category.hoverColor} text-gray-800 shadow-sm border-gray-200 hover:border-gray-300 hover:shadow-md`
                      }
                      ${!disabled && "focus:ring-2 focus:ring-green-400 focus:ring-opacity-50"}
                    `}
                    aria-pressed={selected}
                    aria-disabled={disabled}
                  >
                    {/* Selected indicator */}
                    {selected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-md"
                      >
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </motion.div>
                    )}

                    {/* Time text */}
                    <div className="relative z-10">
                      {time}
                    </div>

                    {/* Booked indicator */}
                    {disabled && !selected && (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="w-4 h-0.5 bg-red-500 rotate-45 absolute"></div>
    <div className="w-4 h-0.5 bg-red-500 -rotate-45 absolute"></div>
  </div>
)}
                  </motion.button>
                );
              })}
            </div>

            {/* Category Footer */}
            {stats.available === 0 && (
              <div className="mt-4 text-center py-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-red-600 text-sm font-medium">
                  No available slots in this time period
                </p>
              </div>
            )}
          </motion.div>
        );
      })}

      {/* Legend */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 shadow-sm">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded"></div>
            <span className="text-gray-600">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border-2 border-gray-200 rounded"></div>
            <span className="text-gray-600">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-0.5 bg-red-400 rotate-45"></div>
              </div>
            </div>
            <span className="text-gray-600">Booked</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeSelection;