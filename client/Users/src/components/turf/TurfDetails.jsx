import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import useTurfData from "../../hooks/useTurfData";
import useReviews from "../../hooks/useReviews";
import Reviews from "../reviews/Reviews";
import TurfDetailsSkeleton from "../ui/TurfDetailsSkeleton";
import { MapPin, Clock, Activity, IndianRupee, Star, Users, Calendar, Shield, AlertTriangle, ArrowRight, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

const TurfDetails = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, turfs } = useTurfData();
  const { averageRating } = useReviews(id);
  const [animateContent, setAnimateContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateContent(true), 300);
    window.scrollTo(0, 0);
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
        
        <div className="container mx-auto px-4 pt-24">
          <TurfDetailsSkeleton />
        </div>
      </div>
    );
  }

  const turf = turfs.find((t) => t._id === id);

  if (!turf) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center p-4">
        {/* Floating Background Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-red-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-red-100 rounded-full opacity-30 animate-bounce blur-lg"></div>
        </div>

        <div className="relative bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-red-100/50 max-w-md w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Turf Not Found</h2>
            <p className="text-gray-600 mb-6">The turf you're looking for doesn't exist or has been removed.</p>
            <button 
              onClick={() => navigate('/turfs')}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Browse All Turfs
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleReservation = () => {
    if (isLoggedIn) {
      navigate(`/auth/reserve/${id}`);
    } else {
      navigate(`/login`);
    }
  };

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

      <motion.div
        className="container mx-auto px-4 py-8 pt-24 space-y-10 max-w-7xl relative z-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-30 animate-pulse"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group hover:scale-110 transition-transform duration-300">
              <ImageIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight mb-4 animate-fadeInUp">
            Turf Details
          </h1>
          
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            Explore this amazing turf and book your perfect game session
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Enhanced Image & Title Section */}
          <motion.div
            className="group relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            {/* Card Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
            
            <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-green-100/50">
              {/* Top Gradient Bar */}
              <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
              
              <div className="relative h-96 overflow-hidden">
                <img
                  src={turf.image || "/banner-1.png"}
                  alt={turf.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Image Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.h2
                    className="text-3xl lg:text-4xl font-extrabold text-white drop-shadow-lg mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {turf.name}
                  </motion.h2>
                  
                  <div className="flex items-center space-x-3 text-white mb-4">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <p className="text-lg font-medium">{turf.location}</p>
                  </div>

                  {/* Rating Badge */}
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-white font-semibold">
                      {averageRating ? averageRating.toFixed(1) : 'New'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Details & Description Section */}
          <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {/* Card Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
            
            <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 flex flex-col justify-between h-full border border-green-100/50">
              {/* Top Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 rounded-t-3xl"></div>
              
              <div className="pt-4">
                {/* Rating Section */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                      Customer Rating
                    </h3>
                    <div className="flex items-center gap-3">
                      {averageRating ? (
                        <>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-6 h-6 ${
                                  star <= Math.round(averageRating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-2xl font-bold text-green-600">
                            ({averageRating.toFixed(1)})
                          </span>
                        </>
                      ) : (
                        <div className="bg-green-100 px-4 py-2 rounded-full">
                          <p className="text-green-700 font-semibold">No reviews yet - Be the first!</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-gray-800 mb-3">About This Turf</h4>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
                    <p className="text-gray-700 leading-relaxed">{turf.description}</p>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <InfoItem
                    icon={<IndianRupee />}
                    label="Price per Hour"
                    value={`₹ ${turf.pricePerHour}`}
                    bgColor="from-green-400 to-emerald-500"
                    bgLight="from-green-50 to-emerald-50"
                    borderColor="border-green-200"
                  />
                  <InfoItem
                    icon={<Activity />}
                    label="Sports Available"
                    value={turf.sportTypes.join(", ")}
                    bgColor="from-emerald-400 to-teal-500"
                    bgLight="from-emerald-50 to-teal-50"
                    borderColor="border-emerald-200"
                  />
                  <InfoItem 
                    icon={<Clock />} 
                    label="Opening Time" 
                    value={turf.openTime}
                    bgColor="from-lime-400 to-green-500"
                    bgLight="from-lime-50 to-green-50"
                    borderColor="border-lime-200"
                  />
                  <InfoItem 
                    icon={<Clock />} 
                    label="Closing Time" 
                    value={turf.closeTime}
                    bgColor="from-green-500 to-emerald-600"
                    bgLight="from-green-50 to-emerald-50"
                    borderColor="border-green-200"
                  />
                </div>
              </div>

              {/* Reserve Button */}
              <div className="mt-auto">
                <motion.button
                  type="button"
                  className="group/btn relative w-full px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg transform hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden"
                  onClick={handleReservation}
                  aria-label={`Reserve turf ${turf.name}`}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Shield className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" />
                    <span className="text-lg">Reserve Now</span>
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                </motion.button>
                
                {!isLoggedIn && (
                  <p className="text-center text-sm text-gray-500 mt-3">
                    You'll be redirected to login first
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Reviews Section */}
        <motion.div
          className="mt-16 max-w-6xl mx-auto group relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          {/* Section Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
          
          <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-green-100/50 overflow-hidden">
            {/* Top Gradient Bar */}
            <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
            
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    Reviews & Ratings
                  </h3>
                </div>
                <p className="text-gray-600">See what other players think about this turf</p>
              </div>
              
              <Reviews turfId={id} />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style >{`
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
          animation: fadeInUp 0.8s ease-out;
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

const InfoItem = ({ icon, label, value, bgColor, bgLight, borderColor }) => (
  <div className={`group relative p-4 bg-gradient-to-br ${bgLight} rounded-xl border ${borderColor} hover:shadow-lg transition-all duration-300`}>
    <div className="flex items-start space-x-3">
      <div className={`w-10 h-10 bg-gradient-to-br ${bgColor} rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
        {React.cloneElement(icon, { className: "w-5 h-5 text-white" })}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-500 mb-1">{label}</p>
        <p className="text-lg font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </div>
);

export default TurfDetails;