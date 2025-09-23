import { parse, isAfter, addHours } from "date-fns";
import { motion } from "framer-motion";

const TimeSelection = ({
  availableTimes,
  selectedStartTime,
  handleTimeSelection,
  isTimeSlotBooked,
  timeSlots,
  duration,
}) => {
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

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4 text-green-700 tracking-wide">
        Select Start Time
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {availableTimes.map((time) => {
          const selected = isTimeSlotSelected(time);
          const disabled = isTimeSlotDisabled(time);

          return (
            <motion.button
              key={time}
              whileTap={{ scale: disabled ? 1 : 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => !disabled && handleTimeSelection(time)}
              disabled={disabled}
              className={`
                rounded-lg px-3 py-2 font-semibold text-sm transition-all duration-300 focus:outline-none
                ${
                  selected
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                    : disabled
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-200 text-green-800 shadow-sm"
                }
                ${!disabled && "focus:ring-2 focus:ring-green-400 focus:ring-opacity-50"}
              `}
              aria-pressed={selected}
              aria-disabled={disabled}
            >
              {time}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TimeSelection;
