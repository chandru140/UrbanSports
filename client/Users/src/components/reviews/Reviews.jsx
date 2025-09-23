import { useState } from "react";
import useReviews from "../../hooks/useReviews";
import { format } from "date-fns";
import ReviewSkeleton from "../ui/ReviewSkeleton";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const REVIEWS_PER_PAGE = 5;

const Reviews = ({ turfId }) => {
  const { reviews, loading } = useReviews(turfId);
  const [displayCount, setDisplayCount] = useState(REVIEWS_PER_PAGE);

  if (loading) return <ReviewSkeleton />;

  const handleLoadMore = () => {
    setDisplayCount((prevCount) => prevCount + REVIEWS_PER_PAGE);
  };

  return (
    <div className="mt-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-extrabold mb-6 text-green-700">Reviews</h2>
      {reviews.length === 0 ? (
        <p className="text-green-600 font-medium">No reviews yet.</p>
      ) : (
        <>
          <div className="space-y-6">
            <AnimatePresence>
              {reviews.slice(0, displayCount).map((review) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.4 }}
                  className="card bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-green-100"
                >
                  <div className="card-body p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-green-800 text-lg">
                        {review.user.name || "Anonymous"}
                      </div>
                      <div className="text-sm text-green-500">
                        {format(new Date(review.createdAt), "MMM d, yyyy")}
                      </div>
                    </div>
                    <div className="rating rating-md">
                      {[...Array(review.rating)].map((_, i) => (
                        <input
                          key={i}
                          type="radio"
                          name={`rating-${review._id}`}
                          className="mask mask-star-2 bg-gradient-to-r from-yellow-400 to-yellow-500 cursor-auto"
                          readOnly
                          disabled
                          aria-label={`${review.rating} star${review.rating > 1 ? "s" : ""}`}
                        />
                      ))}
                    </div>
                    <p className="text-green-700 text-sm break-words leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {displayCount < reviews.length && (
            <div className="text-center mt-8">
              <motion.button
                className="btn btn-outline btn-primary inline-flex items-center gap-2 border-green-500 text-green-600 hover:bg-gradient-to-r hover:from-green-400 hover:to-emerald-500 hover:text-white transition-all rounded-full shadow-md px-6 py-2 font-semibold"
                onClick={handleLoadMore}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Load more reviews"
              >
                Load More
                <ChevronDown className="w-4 h-4" />
              </motion.button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Reviews;
