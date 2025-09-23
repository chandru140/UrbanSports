import { format } from "date-fns";
import { getEndTime } from "../../utils/dateUtils";

const ReservationSummary = ({
  selectedDate,
  selectedStartTime,
  duration,
  pricePerHour,
}) => {
  return (
    <div className="mt-6 p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl shadow-lg border border-green-200 max-w-md mx-auto animate-fadeIn">
      <h3 className="text-xl font-extrabold mb-4 text-green-700 text-center tracking-wide">
        Your Reservation
      </h3>
      <div className="text-green-900 space-y-2 text-sm sm:text-base">
        <p>
          <span className="font-semibold">Date:</span>{" "}
          {format(selectedDate, "dd-MM-yyyy")}
        </p>
        <p>
          <span className="font-semibold">Time:</span>{" "}
          {selectedStartTime} to {getEndTime(selectedStartTime, duration)}
        </p>
        <p>
          <span className="font-semibold">Duration:</span> {duration} hour
          {duration > 1 ? "s" : ""}
        </p>
        <p className="font-bold text-lg mt-4 border-t pt-3 border-green-300">
          Price: {pricePerHour * duration} INR
        </p>
      </div>

      {/* Fade-in Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.7s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default ReservationSummary;
