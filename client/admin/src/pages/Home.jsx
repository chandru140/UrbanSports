import { Link } from "react-router-dom";
import { Carousel, Footer } from "@components/common";
import { useState, useEffect } from "react";
import { Shield, Users, BarChart3, Settings, Calendar, MapPin, TrendingUp, Activity } from "lucide-react";

import banner1 from "/banner-1.png";
import banner2 from "/banner-2.jpeg";
import banner3 from "/banner-3.jpeg";

const Home = () => {
  const slides = [banner1, banner2, banner3];
  const [animateStats, setAnimateStats] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimateStats(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const adminStats = [
    { icon: Users, label: "Total Users", value: "1,250", color: "text-green-600", trend: "+12%" },
    { icon: MapPin, label: "Active Turfs", value: "85", color: "text-emerald-600", trend: "+5%" },
    { icon: Calendar, label: "Bookings Today", value: "47", color: "text-lime-600", trend: "+23%" },
    { icon: BarChart3, label: "Revenue", value: "₹2.4L", color: "text-green-700", trend: "+18%" }
  ];

  const quickActions = [
    {
      icon: Shield,
      title: "User Management",
      description: "Manage user accounts and permissions",
      color: "bg-gradient-to-br from-green-400 to-emerald-500",
      link: "/admin/users"
    },
    {
      icon: MapPin,
      title: "Turf Management",
      description: "Add, edit, and manage turf locations",
      color: "bg-gradient-to-br from-emerald-400 to-teal-500",
      link: "/admin/turfs"
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "View detailed reports and analytics",
      color: "bg-gradient-to-br from-lime-400 to-green-500",
      link: "/admin/analytics"
    },
    {
      icon: Settings,
      title: "Settings",
      description: "Configure system settings and preferences",
      color: "bg-gradient-to-br from-green-500 to-emerald-600",
      link: "/admin/settings"
    }
  ];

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

      {/* Admin Dashboard Header */}
      <div className="relative pt-20 pb-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Welcome to your UrbanSports admin panel. Monitor, manage, and optimize your turf booking platform.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-8 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {adminStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-green-100/50 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl transform group-hover:scale-110 transition-transform duration-300 opacity-50"></div>
                      <div className="relative w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                      <TrendingUp className="w-3 h-3" />
                      {stat.trend}
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${stat.color} mb-1 ${animateStats ? 'animate-bounce' : ''}`} style={{animationDelay: `${index * 200}ms`}}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="relative min-h-[60vh] flex items-center py-12">
        <div className="container mx-auto px-4">
          <div className="hero-content flex-col lg:flex-row-reverse gap-12 items-center">
            {/* Enhanced Carousel */}
            <div className="w-full lg:w-1/2 transform hover:scale-105 transition-transform duration-500">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-4 border-green-100/50">
                  <div className="h-3 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
                  <div className="p-2">
                    <Carousel slides={slides} />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Enhanced Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="space-y-6 animate-fadeInUp">
                <div className="inline-flex items-center gap-2 bg-green-100/50 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                  <Activity className="w-4 h-4 text-green-600" />
                  <span className="text-green-700 font-semibold text-sm">Admin Portal</span>
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight">
                  Welcome to
                  <br />
                  <span className="relative">
                    UrbanSports Admin
                    <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Discover and book the best turf fields in your area. Whether you're planning a casual game or a tournament, 
                  <span className="font-semibold text-green-700"> UrbanSports has got you covered.</span>
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/login"
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg transform hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2 justify-center">
                      <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Admin Login
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  </Link>
                  
                  <button className="px-8 py-4 border-2 border-green-500 text-green-600 font-bold rounded-full hover:bg-green-50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center">
                    <BarChart3 className="w-5 h-5" />
                    View Analytics
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="relative py-16 bg-white/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.link}
                  className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-green-100/50"
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{action.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />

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
          animation: fadeInUp 0.8s ease-out;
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

export default Home;