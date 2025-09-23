import { useState, useEffect } from "react";
import TurfCard from "./TurfCard.jsx";
import TurfCardSkeleton from "../ui/TurfCardSkeleton.jsx";
import useTurfData from "../../hooks/useTurfData.jsx";
import SearchTurf from "../search/SearchTurf.jsx";
import { MapPin, Search, AlertCircle, Grid, List, Filter } from "lucide-react";

const Turf = () => {
  const { turfs, loading, error } = useTurfData();
  const [filteredTurfs, setFilteredTurfs] = useState(turfs);
  const [viewMode, setViewMode] = useState('grid');
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = turfs.filter(
      (turf) =>
        turf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        turf.sportTypes.some((sport) =>
          sport.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        turf.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTurfs(filtered);
  };

  if (error) {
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
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
            <p className="text-gray-600 mb-4">We couldn't load the turfs right now.</p>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
              Error: {error.message}
            </div>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const displayTurfs = filteredTurfs.length > 0 ? filteredTurfs : turfs;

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

      <div className="container mx-auto px-4 py-8 pt-24 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-30 animate-pulse"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group hover:scale-110 transition-transform duration-300">
              <MapPin className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight mb-4 animate-fadeInUp">
            Discover Amazing
            <br />
            <span className="relative">
              Turfs
              <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            Find and book the perfect turf for your next game. From football to cricket, 
            <span className="font-semibold text-green-700"> we have the best venues waiting for you.</span>
          </p>

          {/* Stats Banner */}
          <div className="mt-8 inline-flex items-center gap-6 bg-white/80 backdrop-blur-md rounded-full px-8 py-4 shadow-lg border border-green-100/50 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{turfs?.length || 0}</div>
              <div className="text-sm text-gray-600">Total Turfs</div>
            </div>
            <div className="w-px h-8 bg-green-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{displayTurfs?.length || 0}</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
          </div>
        </div>

        {/* Search and Controls Section */}
        <div className="mb-8">
          <div className="relative group mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
            <div className="relative bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-green-100/50 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Search className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Search Turfs
                </h3>
              </div>
              <SearchTurf onSearch={handleSearch} />
            </div>
          </div>

          {/* View Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-gray-600 font-medium">View:</span>
              <div className="flex bg-white/80 backdrop-blur-sm rounded-full p-1 shadow-md border border-green-100">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <List className="w-4 h-4" />
                  List
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-300 shadow-md border border-green-100">
                <Filter className="w-4 h-4" />
                <span className="font-medium text-sm">Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mb-6">
          {filteredTurfs.length !== turfs.length && (
            <div className="bg-green-100/80 backdrop-blur-sm border border-green-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-green-600" />
                <p className="text-green-800 font-medium">
                  Showing {displayTurfs.length} of {turfs.length} turfs
                  {filteredTurfs.length === 0 && (
                    <span className="text-green-600"> - No results found. Showing all turfs instead.</span>
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Turfs Grid */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
            : 'flex flex-col gap-4'
        }`}>
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="animate-fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <TurfCardSkeleton />
                </div>
              ))
            : displayTurfs.map((turf, index) => (
                <div
                  key={turf._id}
                  className={`transform hover:scale-105 transition-all duration-300 ${
                    animateCards ? 'animate-fadeInUp' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <TurfCard turf={turf} viewMode={viewMode} />
                </div>
              ))}
        </div>

        {/* Empty State */}
        {!loading && displayTurfs.length === 0 && (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="w-12 h-12 text-gray-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Turfs Found</h3>
            <p className="text-gray-600 mb-6">We couldn't find any turfs matching your search criteria.</p>
            <button 
              onClick={() => {
                setFilteredTurfs(turfs);
                // Reset search if you have access to the search component's reset function
              }}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Show All Turfs
            </button>
          </div>
        )}

        {/* Load More Button (if needed) */}
        {!loading && displayTurfs.length > 0 && (
          <div className="text-center mt-12">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg transform hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Load More Turfs
                <MapPin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        )}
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

        /* Custom backdrop blur */
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .backdrop-blur-sm {
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
      `}</style>
    </div>
  );
};

export default Turf;