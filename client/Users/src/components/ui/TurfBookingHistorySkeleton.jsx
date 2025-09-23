import { motion } from "framer-motion";

const TurfBookingHistorySkeleton = () => {
  return (
    <motion.div
      className="container mx-auto p-4 bg-green-50 rounded-lg"
      initial={{ opacity: 0.6 }}
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      aria-live="polite"
      role="status"
      aria-busy="true"
    >
      <div className="h-8 rounded w-3/4 mx-auto mb-8 bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>

      {[1, 2, 3].map((item) => (
        <motion.div
          key={item}
          className="card bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100 mb-6 mx-auto lg:w-1/2"
          initial={{ scale: 0.98, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: item * 0.15, duration: 0.6, ease: "easeOut" }}
        >
          <div className="card-body p-6 space-y-6">
            <div className="h-6 rounded w-1/2 mb-4 bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                {[1, 2, 3, 4].map((line) => (
                  <div key={line} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300"></div>
                    <div className="h-4 rounded w-3/4 bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-center items-center space-y-3">
                <div className="w-32 h-32 rounded-lg bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>
                <div className="h-4 rounded w-1/2 bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
              </div>
            </div>

            <div className="mt-4">
              <div className="h-10 rounded w-1/3 bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300"></div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TurfBookingHistorySkeleton;
