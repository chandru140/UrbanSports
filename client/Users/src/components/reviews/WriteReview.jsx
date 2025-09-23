import { Star } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const WriteReview = ({
  rating,
  review,
  isSubmitting,
  onClose,
  onRatingChange,
  onReviewChange,
  onSubmit,
}) => {
  const [ratingError, setRatingError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      setRatingError(true);
      return;
    }
    setRatingError(false);
    onSubmit();
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-green-100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 25 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-dialog-title"
      >
        <h2
          id="review-dialog-title"
          className="text-2xl font-extrabold mb-6 text-green-700 text-center"
        >
          Write a Review
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 text-green-700">
              Rating
            </label>
            <div className="flex space-x-3 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  role="button"
                  tabIndex={0}
                  aria-label={`${star} star${star > 1 ? "s" : ""}${star <= rating ? " selected" : ""}`}
                  className={`w-10 h-10 cursor-pointer transition-colors duration-300 ${
                    star <= rating
                      ? "text-yellow-400 fill-current"
                      : "text-green-200 hover:text-green-400"
                  }`}
                  onClick={() => onRatingChange(star)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      onRatingChange(star);
                    }
                  }}
                />
              ))}
            </div>
            {ratingError && (
              <p className="text-red-600 text-sm text-center mt-2">
                Please select a rating.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="review"
              className="block text-sm font-semibold mb-2 text-green-700"
            >
              Your Review
            </label>
            <textarea
              id="review"
              rows={4}
              className="textarea textarea-bordered w-full rounded-lg border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 bg-white shadow-sm transition-all duration-300 resize-y"
              value={review}
              onChange={onReviewChange}
              placeholder="Write your review here..."
              aria-required="true"
              title="Please enter your review"
              disabled={isSubmitting}
            ></textarea>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              className="btn btn-ghost text-green-600 font-semibold hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              className="btn btn-primary bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg shadow-lg hover:from-emerald-600 hover:to-green-500 disabled:opacity-50 disabled:cursor-not-allowed px-6"
              disabled={isSubmitting}
              whileTap={{ scale: 0.95 }}
              aria-live="polite"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default WriteReview;
