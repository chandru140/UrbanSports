import { Clock, MapPin, IndianRupee, Calendar, Star, QrCode, History, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import useBookingHistory from "../../hooks/useBookingHistory";
import useWriteReview from "../../hooks/useWriteReview";
import TurfBookingHistorySkeleton from "../../components/ui/TurfBookingHistorySkeleton";
import WriteReview from "../../components/reviews/WriteReview";

const TurfBookingHistory = () => {
  const { loading, bookings } = useBookingHistory();
  const {
    isReviewModalOpen,
    rating,
    review,
    isSubmitting,
    openReviewModal,
    closeReviewModal,
    handleRatingChange,
    handleReviewChange,
    submitReview,
  } = useWriteReview();

  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
        {/* Floating Background Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg"></div>
        </div>
        
        <div className="container mx-auto p-4 pt-24">
          <TurfBookingHistorySkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
        <div className="absolute top-60 right-20 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-lime-100 rounded-full opacity-25 animate-pulse blur-lg" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-36 h-36 bg-green-200 rounded-full opacity-15 animate-pulse blur-xl" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Animated Grass Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grassPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10" stroke="#22c55e" strokeWidth="0.5" fill="none">
                <animate attributeName="d" dur="4s" repeatCount="indefinite" 
                  values="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10;M2,10 Q5,7 8,10 M4,10 Q7,5 10,10;M2,10 Q5,5 8,10 M4,10 Q7,3 10,10"/>
              </path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grassPattern)"/>
        </svg>
      </div>

      <div className="container mx-auto p-4 pt-24 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-30 animate-pulse"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group hover:scale-110 transition-transform duration-300">
              <History className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight mb-4 animate-fadeInUp">
            Your Booking
            <br />
            <span className="relative">
              History
              <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            Track all your turf bookings and share your experience with others. 
            <span className="font-semibold text-green-700"> Your feedback helps improve our service.</span>
          </p>

          {/* Stats Banner */}
          <div className="mt-8 inline-flex items-center gap-6 bg-white/80 backdrop-blur-md rounded-full px-8 py-4 shadow-lg border border-green-100/50 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{bookings?.length || 0}</div>
              <div className="text-sm text-gray-600">Total Bookings</div>
            </div>
            <div className="w-px h-8 bg-green-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {bookings?.filter(b => new Date(b.timeSlot.date) > new Date()).length || 0}
              </div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {bookings.map((booking, index) => (
            <div
              key={booking._id}
              className={`group relative transform hover:scale-[1.02] transition-all duration-300 ${
                animateCards ? 'animate-fadeInUp' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Card Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              
              {/* Main Card */}
              <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100/50 overflow-hidden">
                {/* Top Status Bar */}
                <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
                
                <div className="p-8">
                  {/* Card Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-1">{booking.turf.name}</h2>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">Confirmed</span>
                          <span className="text-gray-500">#{booking._id.slice(-6).toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Price Badge */}
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full shadow-lg">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-5 h-5" />
                        <span className="text-xl font-bold">{booking.totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  {/* Booking Details Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Left Column - Details */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Location */}
                        <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-md">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Location</p>
                            <p className="text-gray-800 font-semibold">{booking.turf.location}</p>
                          </div>
                        </div>

                        {/* Date */}
                        <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center shadow-md">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Date</p>
                            <p className="text-gray-800 font-semibold">{booking.timeSlot.date}</p>
                          </div>
                        </div>

                        {/* Time Slot */}
                        <div className="md:col-span-2 flex items-start gap-3 p-4 bg-gradient-to-br from-lime-50 to-green-50 rounded-xl border border-lime-100">
                          <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg flex items-center justify-center shadow-md">
                            <Clock className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Time Slot</p>
                            <p className="text-gray-800 font-semibold text-lg">
                              {booking.timeSlot.formattedStartTime} - {booking.timeSlot.formattedEndTime}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - QR Code */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative group/qr">
                        <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover/qr:opacity-30 transition-opacity duration-300"></div>
                        <div className="relative bg-white p-4 rounded-2xl shadow-lg border-2 border-green-100 group-hover/qr:border-green-200 transition-colors duration-300">
                          <img
                            src={booking.qrCode}
                            alt="Booking QR Code"
                            className="w-32 h-32 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <div className="flex items-center gap-2 text-green-600 mb-1">
                          <QrCode className="w-4 h-4" />
                          <span className="text-sm font-semibold">Booking QR</span>
                        </div>
                        <p className="text-xs text-gray-500">Scan for quick access</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="text-center">
                    <button
                      className="group/btn relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg transform hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden"
                      onClick={() => openReviewModal(booking.turf._id)}
                    >
                      <span className="relative z-10 flex items-center gap-2 justify-center">
                        <Star className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                        Write a Review
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!loading && bookings.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto">
                <History className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Yet</h3>
            <p className="text-gray-600 mb-6">You haven't made any turf bookings. Start exploring and book your first turf!</p>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Explore Turfs
            </button>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <WriteReview
          rating={rating}
          review={review}
          isSubmitting={isSubmitting}
          onClose={closeReviewModal}
          onRatingChange={handleRatingChange}
          onReviewChange={handleReviewChange}
          onSubmit={submitReview}
        />
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        /* Custom backdrop blur */
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>
    </div>
  );
};

export default TurfBookingHistory;