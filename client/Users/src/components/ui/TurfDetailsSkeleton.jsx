import { motion } from "framer-motion";

const TurfDetailsSkeleton = () => (
  <motion.div
    className="container mx-auto px-4 py-8"
    initial={{ opacity: 0.6 }}
    animate={{ opacity: [0.6, 1, 0.6] }}
    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    aria-live="polite"
    role="status"
    aria-busy="true"
  >
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left image skeletons */}
      <div className="space-y-4">
        <div className="rounded-lg h-64 w-full bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>
        <div className="rounded-lg h-32 w-full bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
      </div>

      {/* Right info card skeleton */}
      <motion.div
        className="card bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100"
        initial={{ scale: 0.98, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="card-body p-6 space-y-6">
          <div className="h-8 w-3/4 rounded bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
          <div className="h-4 w-1/2 rounded bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
          <div className="h-20 w-full rounded bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-3/4 rounded bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
                <div className="h-8 w-full rounded bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>
              </div>
            ))}
          </div>
          <div className="h-10 w-1/3 rounded ml-auto bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 mt-4"></div>
        </div>
      </motion.div>

      {/* Bottom skeleton */}
      <div className="h-8 w-1/4 rounded mx-auto bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
    </div>
  </motion.div>
);

export default TurfDetailsSkeleton;
