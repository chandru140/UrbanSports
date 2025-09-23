const ReviewSkeleton = () => {
  return (
    <div className="card bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100 animate-pulse p-6 max-w-md mx-auto">
      <div className="card-body space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="font-semibold">
            <div className="h-5 rounded w-24 bg-gradient-to-r from-green-200 via-emerald-200 to-lime-200"></div>
          </div>
          <div className="text-sm text-green-400">
            <div className="h-4 rounded w-20 bg-gradient-to-r from-green-100 via-emerald-100 to-lime-100"></div>
          </div>
        </div>

        {/* Star rating skeleton */}
        <div className="rating rating-md flex space-x-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-6 h-6 mask mask-star-2 bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300 opacity-40"
            />
          ))}
        </div>

        {/* Text lines */}
        <div className="space-y-2">
          <div className="h-4 rounded bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
          <div className="h-4 rounded bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
          <div className="h-4 rounded w-3/4 bg-gradient-to-r from-green-50 via-emerald-50 to-lime-50"></div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSkeleton;
