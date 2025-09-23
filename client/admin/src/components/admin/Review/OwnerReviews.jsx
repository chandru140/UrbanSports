import { Star, MessageSquare, TrendingUp, Users, Filter, Search, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import useOwnerReviews from "@hooks/owner/useOwnerReviews";
import ReviewsSkeleton from "./ReviewSkeleton";

const OwnerReviews = () => {
  const { turfs, selectedTurf, setSelectedTurf, loading, error } = useOwnerReviews();
  const [animateCards, setAnimateCards] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRating, setFilterRating] = useState("all");

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg"></div>
        </div>
        <div className="container mx-auto p-4 pt-24">
          <ReviewsSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center p-4">
        <div className="relative bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-red-100/50 max-w-md w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Reviews Error</h2>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Filter reviews based on search and rating
  const getFilteredReviews = (reviews) => {
    return reviews.filter(review => {
      const matchesSearch = review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           review.userName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRating = filterRating === "all" || review.rating.toString() === filterRating;
      return matchesSearch && matchesRating;
    });
  };

  const selectedTurfData = turfs.find((t) => t.id === selectedTurf);
  const filteredReviews = selectedTurfData ? getFilteredReviews(selectedTurfData.reviews) : [];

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

      <div className="relative z-10 p-4 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-30 animate-pulse"></div>
              <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group hover:scale-110 transition-transform duration-300">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight mb-4">
              Turf Reviews
              <br />
              <span className="relative text-3xl">
                Management
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Monitor and manage customer feedback across all your turf locations
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Enhanced Turf Sidebar */}
            <div className="w-full lg:w-1/3">
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                
                <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-green-100/50 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                          Your Turfs
                        </h3>
                        <p className="text-sm text-gray-500">Select to view reviews</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {turfs.map((turf, index) => (
                        <button
                          key={turf.id}
                          className={`w-full p-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-left ${
                            selectedTurf === turf.id
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                              : 'bg-gradient-to-br from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 border border-green-200'
                          } ${animateCards ? 'animate-fadeInUp' : 'opacity-0'}`}
                          style={{ animationDelay: `${index * 100}ms` }}
                          onClick={() => setSelectedTurf(turf.id)}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className={`font-semibold ${selectedTurf === turf.id ? 'text-white' : 'text-gray-800'}`}>
                                {turf.name}
                              </h4>
                              <p className={`text-sm ${selectedTurf === turf.id ? 'text-green-100' : 'text-gray-500'}`}>
                                {turf.reviews.length} reviews
                              </p>
                            </div>
                            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                              selectedTurf === turf.id 
                                ? 'bg-white/20 backdrop-blur-sm' 
                                : 'bg-gradient-to-r from-yellow-100 to-orange-100'
                            }`}>
                              <Star className={`w-4 h-4 ${
                                selectedTurf === turf.id ? 'text-yellow-200' : 'text-yellow-500'
                              } fill-current`} />
                              <span className={`font-semibold text-sm ${
                                selectedTurf === turf.id ? 'text-white' : 'text-gray-700'
                              }`}>
                                {turf.avgRating.toFixed(1)}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Reviews Panel */}
            <div className="w-full lg:w-2/3">
              {selectedTurf ? (
                <div className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
                  
                  <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-emerald-100/50 overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500"></div>
                    
                    <div className="p-8">
                      {/* Reviews Header */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                        <div className="flex items-center gap-3 mb-4 md:mb-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                            <Eye className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                              {selectedTurfData.name} Reviews
                            </h2>
                            <p className="text-gray-500">
                              {filteredReviews.length} of {selectedTurfData.reviews.length} reviews
                            </p>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-emerald-600">{selectedTurfData.avgRating.toFixed(1)}</div>
                            <div className="text-sm text-gray-500">Average</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{selectedTurfData.reviews.length}</div>
                            <div className="text-sm text-gray-500">Total</div>
                          </div>
                        </div>
                      </div>

                      {/* Filter Controls */}
                      <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                        {/* Search */}
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
                          <input
                            type="text"
                            placeholder="Search reviews..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border-2 border-green-200 rounded-lg focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300"
                          />
                        </div>

                        {/* Rating Filter */}
                        <div className="relative">
                          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
                          <select
                            value={filterRating}
                            onChange={(e) => setFilterRating(e.target.value)}
                            className="pl-10 pr-8 py-2 bg-white border-2 border-green-200 rounded-lg focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300"
                          >
                            <option value="all">All Ratings</option>
                            <option value="5">5 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="3">3 Stars</option>
                            <option value="2">2 Stars</option>
                            <option value="1">1 Star</option>
                          </select>
                        </div>
                      </div>

                      {/* Reviews List */}
                      <div className="space-y-6">
                        {filteredReviews.map((review, index) => (
                          <div
                            key={review.id}
                            className={`group relative bg-gradient-to-br from-white to-green-50/30 rounded-2xl p-6 shadow-md hover:shadow-lg border border-green-100/50 transition-all duration-300 transform hover:-translate-y-1 ${
                              animateCards ? 'animate-fadeInUp' : 'opacity-0'
                            }`}
                            style={{ animationDelay: `${(index + 3) * 100}ms` }}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-md">
                                  <Users className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-bold text-gray-800 text-lg">
                                    {review.userName}
                                  </h3>
                                  <p className="text-sm text-gray-500">Verified Customer</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-orange-100 px-3 py-1 rounded-full">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                <span className="font-bold text-gray-700">{review.rating}</span>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 leading-relaxed bg-white/70 p-4 rounded-xl border border-green-100">
                              {review.comment}
                            </p>
                          </div>
                        ))}
                        
                        {filteredReviews.length === 0 && (
                          <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                              <MessageSquare className="w-8 h-8 text-gray-500" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-600 mb-2">No Reviews Found</h3>
                            <p className="text-gray-500">
                              {searchTerm || filterRating !== "all" 
                                ? "Try adjusting your search or filter criteria"
                                : "No reviews available for this turf yet"
                              }
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl blur opacity-20"></div>
                  <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-200/50 p-16 text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MessageSquare className="w-12 h-12 text-gray-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-600 mb-4">Select a Turf</h3>
                    <p className="text-gray-500 text-lg">Choose a turf from the sidebar to view its reviews and ratings</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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
      `}</style>
    </div>
  );
};

export default OwnerReviews;