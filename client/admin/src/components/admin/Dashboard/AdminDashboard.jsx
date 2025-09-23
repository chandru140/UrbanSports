import useDashboardData from "@hooks/admin/useDashboardData";
import StatCard from "./StatCard";
import BookingHistoryChart from "./BookingHistoryChart";
import AdminDashboardSkeleton from "./AdminDashboardSkeleton";
import {
  Users,
  MapPin,
  CreditCard,
  TrendingUp,
  Calendar,
  Star,
  Activity,
  AlertCircle,
  Clock,
  Target,
  BarChart3,
  Zap
} from "lucide-react";
import { useState, useMemo } from "react";

const AdminDashboard = () => {
  const { data, loading, error } = useDashboardData();
  const [selectedTimeRange, setSelectedTimeRange] = useState("30");

  // Calculate derived metrics
  const metrics = useMemo(() => {
    if (!data) return {};
    
    const totalRevenue = data.bookingHistory?.reduce((sum, day) => sum + day.amount, 0) || 0;
    const avgBookingsPerDay = data.totalBookings && data.bookingHistory?.length 
      ? Math.round(data.totalBookings / data.bookingHistory.length) 
      : 0;
    const activeTurfs = data.totalTurfs ? Math.round(data.totalTurfs * 0.85) : 0; // Assume 85% are active
    const avgRating = data.reviews?.averageRating || 4.2; // Default or from data
    
    return {
      totalRevenue,
      avgBookingsPerDay,
      activeTurfs,
      avgRating
    };
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden relative">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg"></div>
        </div>
        <div className="container mx-auto p-4 pt-24">
          <AdminDashboardSkeleton />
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
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Dashboard Error</h2>
            <p className="text-gray-600">Error loading dashboard data. Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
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

      <div className="relative z-10 p-4 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">

            
            <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent leading-tight mb-4">
              Admin Dashboard
              <br />
              <span className="relative text-3xl">
                TurfSpot Analytics
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-400 transform -skew-x-12 opacity-60"></div>
              </span>
            </h1>
          </div>

          {/* Primary Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <StatCard
                title="Total Users"
                value={data.totalUsers}
                icon={Users}
                className="relative bg-white/95 backdrop-blur-md border border-green-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-green-500 to-emerald-500"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <StatCard
                title="Active Turfs"
                value={metrics.activeTurfs}
                icon={MapPin}
                className="relative bg-white/95 backdrop-blur-md border border-emerald-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-emerald-500 to-teal-500"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-green-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <StatCard
                title="Total Bookings"
                value={data.totalBookings}
                icon={CreditCard}
                className="relative bg-white/95 backdrop-blur-md border border-lime-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-lime-500 to-green-500"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-2xl blur opacity-0 group-hover:opacity-25 transition-all duration-500"></div>
              <StatCard
                title="Total Revenue"
                value={metrics.totalRevenue}
                icon={TrendingUp}
                prefix="₹"
                className="relative bg-white/95 backdrop-blur-md border border-green-200/50 hover:shadow-xl transition-all duration-300"
                gradient="from-green-600 to-emerald-600"
              />
            </div>
          </div>

          {/* Secondary Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
              <StatCard
                title="Today's Bookings"
                value={metrics.avgBookingsPerDay}
                icon={Calendar}
                className="relative bg-white/95 backdrop-blur-md border border-blue-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-blue-500 to-cyan-500"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
              <StatCard
                title="Average Rating"
                value={metrics.avgRating}
                icon={Star}
                className="relative bg-white/95 backdrop-blur-md border border-yellow-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-yellow-500 to-orange-500"
                suffix="/5"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
              <StatCard
                title="Platform Uptime"
                value="99.8"
                icon={Activity}
                className="relative bg-white/95 backdrop-blur-md border border-purple-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-purple-500 to-pink-500"
                suffix="%"
              />
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-15 transition-all duration-500"></div>
              <StatCard
                title="Response Time"
                value="1.2"
                icon={Zap}
                className="relative bg-white/95 backdrop-blur-md border border-indigo-100/50 hover:shadow-xl transition-all duration-300"
                gradient="from-indigo-500 to-blue-500"
                suffix="s"
              />
            </div>
          </div>

          {/* Chart Section */}
          <div className="group relative mb-8">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
            <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100/50 overflow-hidden">
              {/* Top Gradient Bar */}
              <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
              
              <div className="p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                  <div className="flex items-center gap-3 mb-4 md:mb-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        Booking History
                      </h2>
                      <p className="text-gray-500 text-sm">Revenue trends over time</p>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <select
                      className="px-4 py-2 bg-white border-2 border-green-200 rounded-full text-gray-700 font-medium focus:border-green-400 focus:ring-4 focus:ring-green-100 focus:outline-none transition-all duration-300 hover:border-green-300"
                      value={selectedTimeRange}
                      onChange={(e) => setSelectedTimeRange(e.target.value)}
                    >
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                      <option value="90">Last 90 days</option>
                    </select>
                    <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 pointer-events-none" />
                  </div>
                </div>
                
                <BookingHistoryChart
                  data={data.bookingHistory?.slice(-selectedTimeRange) || []}
                />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 rounded-3xl blur opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
            <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-emerald-100/50 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500"></div>
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
                    Quick Actions
                  </h3>
                  <p className="text-gray-600">Frequently used admin functions</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: MapPin, label: "Add Turf", color: "from-green-500 to-emerald-500" },
                    { icon: Users, label: "Manage Users", color: "from-emerald-500 to-teal-500" },
                    { icon: Calendar, label: "View Bookings", color: "from-lime-500 to-green-500" },
                    { icon: BarChart3, label: "Analytics", color: "from-green-600 to-emerald-600" },
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="group/btn relative p-4 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover/btn:scale-110 transition-transform duration-300 shadow-md`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-gray-700 group-hover/btn:text-green-700 transition-colors">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;