import { useEffect } from "react";
import { motion } from "framer-motion"; 
import DateSelection from "./DateSelection";
import TimeSelection from "./TimeSelection";
import DurationSelection from "./DurationSelection";
import ReservationSummary from "./ReservationSummary";
import useReservation from "../../hooks/useReservation";
import ReservationSkeleton from "../ui/ReservationSkeleton";

const gradientBg = "bg-gradient-to-br from-green-400 via-emerald-400 to-lime-300";

const Reservation = () => {
  const {
    selectedDate,
    selectedStartTime,
    duration,
    availableTimes,
    timeSlots,
    pricePerHour,
    handleDateChange,
    handleTimeSelection,
    handleDurationChange,
    isTimeSlotBooked,
    isDurationAvailable,
    confirmReservation,
    loading,
  } = useReservation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) return <ReservationSkeleton />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`min-h-screen w-full flex flex-col items-center justify-center ${gradientBg} py-8 px-2`}
    >
      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent drop-shadow-lg"
      >
        Reserve Turf
      </motion.h2>
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="
          w-full max-w-lg sm:max-w-2xl
          bg-white/90 rounded-2xl shadow-2xl backdrop-blur-xl
          border border-emerald-200
          animate-fadeIn
        "
      >
        <div className="p-4 sm:p-6 space-y-6">
          <DateSelection
            selectedDate={selectedDate}
            handleDateChange={handleDateChange}
          />
          <TimeSelection
            availableTimes={availableTimes}
            selectedStartTime={selectedStartTime}
            handleTimeSelection={handleTimeSelection}
            isTimeSlotBooked={isTimeSlotBooked}
            timeSlots={timeSlots}
            duration={duration}
          />
          {selectedStartTime && (
            <DurationSelection
              selectedStartTime={selectedStartTime}
              duration={duration}
              handleDurationChange={handleDurationChange}
              isDurationAvailable={isDurationAvailable}
            />
          )}
          {selectedStartTime && duration > 0 && (
            <ReservationSummary
              selectedDate={selectedDate}
              selectedStartTime={selectedStartTime}
              duration={duration}
              pricePerHour={pricePerHour}
            />
          )}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.99 }}
            className="mt-6"
          >
            <button
              className="
                w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-500 text-white
                shadow-lg transition-all duration-200 text-lg hover:from-emerald-600 hover:to-green-500
                focus:outline-none focus:ring-2 focus:ring-emerald-400
                disabled:opacity-50 disabled:cursor-not-allowed
                relative
              "
              disabled={
                !selectedStartTime ||
                !isDurationAvailable(selectedStartTime, duration) ||
                loading
              }
              onClick={confirmReservation}
            >
              {loading ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="loading loading-spinner loading-md"></span>
                </span>
              ) : (
                "Confirm Reservation"
              )}
            </button>
          </motion.div>
        </div>
      </motion.div>
      <style jsx global>{`
        html {
          background: linear-gradient(135deg, #37ef7f 15%, #24c6dc 100%);
        }
        @media (max-width: 640px) {
          .max-w-lg, .max-w-2xl {
            width: 100%;
            padding: 0px;
            border-radius: 1.2rem;
          }
          h2 {
            font-size: 2rem;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s cubic-bezier(.25,.8,.25,1);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </motion.div>
  );
};

export default Reservation;
