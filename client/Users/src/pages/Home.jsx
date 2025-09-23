import { Link } from "react-router-dom";
import Carousel from "../components/common/Carousel";
import Footer from "../components/layout/Footer";
import useTurfData from "../hooks/useTurfData";
import TurfCard from "../components/turf/TurfCard";
import TurfCardSkeleton from "../components/ui/TurfCardSkeleton";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { MapPin, Clock, Users, Star, ChevronRight, Zap, Shield, Trophy, Play } from "lucide-react";
import CountUp from "react-countup";

import banner1 from "/banner-1.png";
import banner2 from "/banner-2.jpeg";
import banner3 from "/banner-3.jpeg";

const Home = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const { turfs, loading } = useTurfData();
  const slides = [banner1, banner2, banner3];

  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateStats(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { icon: MapPin, label: "Locations", value: "50", suffix: "+", color: "text-green-600" },
    { icon: Users, label: "Happy Players", value: "10000", suffix: "+", color: "text-emerald-600" },
    { icon: Clock, label: "Hours Played", value: "25000", suffix: "+", color: "text-lime-600" },
    { icon: Star, label: "Average Rating", value: "4.8", suffix: "", color: "text-green-700" },
  ];

  const features = [
    {
      icon: Zap,
      title: "Instant Booking",
      description: "Book your favorite turf in seconds with our quick booking system",
      color: "bg-gradient-to-br from-green-400 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Safe and secure payment options with full refund guarantee",
      color: "bg-gradient-to-br from-emerald-400 to-teal-500",
    },
    {
      icon: Trophy,
      title: "Premium Quality",
      description: "Only the best maintained turfs with top-notch facilities",
      color: "bg-gradient-to-br from-lime-400 to-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-emerald-50 text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[80vh] bg-gradient-to-br from-green-100 via-emerald-50 to-lime-50 overflow-hidden flex items-center">
        {/* Animated Background Grass */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grassPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <path
                  d="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10"
                  stroke="#22c55e"
                  strokeWidth="0.5"
                  fill="none"
                >
                  <animate
                    attributeName="d"
                    dur="3s"
                    repeatCount="indefinite"
                    values="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10;
                            M2,10 Q5,7 8,10 M4,10 Q7,5 10,10;
                            M2,10 Q5,5 8,10 M4,10 Q7,3 10,10"
                  />
                </path>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grassPattern)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="hero-content flex-col lg:flex-row-reverse gap-12">
            {/* Carousel (hidden on small screens) */}
            <div className="w-full lg:w-1/2 transform hover:scale-105 transition-transform duration-500 hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-2xl blur opacity-30 animate-pulse"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-green-200">
                  <Carousel slides={slides} />
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="space-y-6 animate-fadeInUp">
                <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight animate-heroTitle">
                  Welcome to Urban Sports 
                  <br />
                  <span className="relative inline-block animate-bounceIn">
                    UrbanSports
                    <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
                  </span>
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed max-w-lg animate-fadeInUp">
                  Discover and book the best turf fields in your area. Whether you're planning a
                  casual game or a tournament,
                  <span className="font-semibold text-green-700"> UrbanSports has got you covered.</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fadeInUp">
                  <Link
                    to={isLoggedIn ? "/auth/turfs" : "/signup"}
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg transform hover:scale-110 hover:shadow-[0_0_25px_#22c55e] transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2 justify-center">
                      Get Started
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  </Link>

                  {/* <button className="px-8 py-4 border-2 border-green-500 text-green-600 font-bold rounded-full hover:bg-green-50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center">
                    <Play className="w-5 h-5" />
                    Watch Demo
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div id="stats" className="relative py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center group cursor-pointer transform hover:scale-110 transition-all duration-300"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full transform group-hover:scale-110 transition-transform duration-300"></div>
                    <div className="relative w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div
                    className={`text-3xl font-bold ${stat.color} mb-2 ${
                      animateStats ? "animate-bounce" : ""
                    }`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {animateStats && <CountUp end={parseInt(stat.value)} suffix={stat.suffix} duration={2} />}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Urban Spots?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-green-100"
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div
                      className={`w-16 h-16 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Featured Turfs Section */}
      <div className="container mx-auto p-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 relative inline-block">
            Featured Turfs
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"></div>
          </h2>
          <p className="text-gray-600 text-lg mt-6">Discover our handpicked premium turf locations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div key={`skeleton-${index}`} className="animate-pulse">
                  <TurfCardSkeleton />
                </div>
              ))
            : turfs
                .slice(0, 3)
                .map((turf, index) => (
                  <div
                    key={turf._id}
                    className="transform hover:scale-105 transition-all duration-300 animate-fadeInUp"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <TurfCard turf={turf} />
                  </div>
                ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to={isLoggedIn ? "/auth/turfs" : "/turfs"}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            View More Turfs
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 overflow-hidden">
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-20" viewBox="0 0 100 20" preserveAspectRatio="none">
            <defs>
              <pattern id="wave" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M0,10 Q25,0 50,10 T100,10 V20 H0 Z"
                  fill="rgba(255,255,255,0.1)"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    dur="4s"
                    repeatCount="indefinite"
                    values="0,0;-100,0;0,0"
                  />
                </path>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wave)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Play?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of players who trust UrbanSports for their game bookings. Start your
            journey today!
          </p>
          <Link
            to={isLoggedIn ? "/auth/turfs" : "/signup"}
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-green-600 font-bold rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:bg-green-50"
          >
            Book Your Turf Now
            <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </div>

      <Footer />

      {/* Animations */}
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

        @keyframes heroTitle {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: translateY(-50px) scale(0.9);
          }
          60% {
            opacity: 1;
            transform: translateY(10px) scale(1.05);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-heroTitle {
          animation: heroTitle 1.2s ease-out forwards;
        }

        .animate-bounceIn {
          animation: bounceIn 1.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Home;
