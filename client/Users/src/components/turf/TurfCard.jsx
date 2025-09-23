import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const TurfCard = ({ turf }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <motion.div
      className="card bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100 overflow-hidden w-full max-w-md mx-auto sm:max-w-sm md:max-w-md lg:max-w-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.03, boxShadow: "0 15px 25px rgba(16, 185, 129, 0.4)" }}
    >
      <figure>
        <img
          src={turf.image}
          alt={turf.name}
          className="w-full h-48 sm:h-52 md:h-56 object-cover rounded-t-2xl"
          loading="lazy"
          draggable={false}
        />
      </figure>

      <div className="card-body p-4 sm:p-6">
        <h2 className="card-title text-green-800 font-bold text-lg sm:text-xl">{turf.name}</h2>

        {turf.location && (
          <p className="text-green-600 text-sm sm:text-base mt-1 font-medium">
            {turf.location}
          </p>
        )}


        <div className="flex flex-wrap gap-2 mt-2 sm:mt-3">
          {turf.sportTypes.map((sport, index) => (
            <span
              key={index}
              className="badge border-2 border-green-500 text-green-700 bg-green-50 hover:bg-gradient-to-r hover:from-green-400 hover:to-emerald-500 hover:text-white cursor-default transition-all duration-300 text-xs sm:text-sm px-2 py-1 rounded"
            >
              {sport}
            </span>
          ))}
        </div>

        <p className="mt-3 text-green-700 font-semibold text-sm sm:text-base">
          Open: <span className="font-normal">{turf.openTime} - {turf.closeTime}</span>
        </p>

        <div className="card-actions justify-end mt-5">
          <Link
            to={isLoggedIn ? `/auth/turf/${turf._id}` : `/turf/${turf._id}`}
            className="btn bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-md hover:from-emerald-600 hover:to-green-500 transition-all duration-300 rounded-full px-5 py-2 text-sm sm:text-base"
            aria-label={`View details of ${turf.name}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default TurfCard;
