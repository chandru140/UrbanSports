import { motion } from "framer-motion";

const TurfCardSkeleton = () => {
  return (
    <motion.div
      className="card bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100 animate-pulse max-w-md mx-auto"
      initial={{ opacity: 0.7 }}
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="h-48 rounded-t-2xl bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>
      <div className="card-body p-6 space-y-4">
        <div className="h-6 rounded w-3/4 bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
        <div className="flex flex-wrap gap-2 mt-4">
          <div className="h-6 rounded w-16 bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300"></div>
          <div className="h-6 rounded w-16 bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300"></div>
        </div>
        <div className="h-4 rounded w-1/2 mt-2 bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
        <div className="card-actions justify-end mt-4">
          <div className="h-10 rounded w-32 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default TurfCardSkeleton;
