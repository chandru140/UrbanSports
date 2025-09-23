import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  X,
  Home,
  Users,
  Building,
  MapPin,
  DollarSign,
  UserPlus,
  ChevronDown,
  ChevronUp,
  Calendar,
  Star,
  BarChart3,
  Settings,
  FileText,
  Shield,
  AlertTriangle,
  MessageSquare,
  CreditCard,
  TrendingUp,
  Clock,
  Filter,
  Search,
  Bell,
  Download,
  Upload,
  Eye,
  Edit,
  Plus,
  UserCheck,
  Building2
} from "lucide-react";

const AdminSidebar = ({ isOpen, toggleSidebar, className }) => {
  const location = useLocation();
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (sectionKey) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const navItems = [
    // Main Dashboard
    { 
      to: "/admin", 
      label: "Dashboard", 
      icon: Home,
      description: "Overview & Analytics"
    },

    // User Management
    {
      label: "User Management",
      icon: Users,
      key: "users",
      subItems: [
        { to: "/admin/users", label: "Users", icon: Users },
        //{ to: "/admin/users/active", label: "Active Users", icon: UserCheck },
        //{ to: "/admin/users/banned", label: "Banned Users", icon: Shield },
        //{ to: "/admin/users/analytics", label: "User Analytics", icon: BarChart3 },
      ],
    },

    // Owner Management
    // {
    //   label: "Owner Management", 
    //   icon: Building,
    //   key: "owners",
    //   subItems: [
    //     { to: "/admin/owners", label: "All Owners", icon: Building },
    //     { to: "/admin/owners/pending", label: "Pending Requests", icon: Clock },
    //     { to: "/admin/owners/approved", label: "Approved Owners", icon: UserCheck },
    //     { to: "/admin/owners/rejected", label: "Rejected Requests", icon: X },
    //     { to: "/admin/owners/analytics", label: "Owner Performance", icon: TrendingUp },
    //   ],
    // },

    // Turf Management - Most Important for 40+ turfs
    {
      label: "Turf Management",
      icon: MapPin,
      key: "turfs", 
      subItems: [
        { to: "/admin/turfs", label: "All Turfs", icon: MapPin },
        //{ to: "/admin/turfs/active", label: "Active Turfs", icon: Eye },
        //{ to: "/admin/turfs/inactive", label: "Inactive Turfs", icon: AlertTriangle },
        { to: "/admin/add-turf", label: "Add New Turf", icon: Plus },
        //{ to: "/admin/turfs/:turfId/edit", label: "Edit Turfs", icon: Edit },
        //{ to: "/admin/turfs/bulk-edit", label: "Bulk Operations", icon: Edit },
        //{ to: "/admin/turfs/locations", label: "Location Manager", icon: Building2 },
        //{ to: "/admin/turfs/pricing", label: "Pricing Management", icon: DollarSign },
        //{ to: "/admin/turfs/maintenance", label: "Maintenance Schedule", icon: Settings },
      ],
    },

    // Booking Management - Critical for operations
    {
      label: "Booking Management",
      icon: Calendar,
      key: "bookings",
      subItems: [
        { to: "/admin/bookings", label: "All Bookings", icon: Calendar },
       // { to: "/admin/bookings/today", label: "Today's Bookings", icon: Clock },
       // { to: "/admin/bookings/upcoming", label: "Upcoming Bookings", icon: TrendingUp },
       // { to: "/admin/bookings/cancelled", label: "Cancelled Bookings", icon: X },
       // { to: "/admin/bookings/disputes", label: "Booking Disputes", icon: AlertTriangle },
       // { to: "/admin/bookings/analytics", label: "Booking Analytics", icon: BarChart3 },
      ],
    },

    // Financial Management
    {
      label: "Financial Management",
      icon: DollarSign,
      key: "finance",
      subItems: [
        { to: "/admin/transactions", label: "Transactions", icon: DollarSign },
       // { to: "/admin/transactions/payments", label: "Payment History", icon: CreditCard },
       // { to: "/admin/transactions/refunds", label: "Refunds", icon: Download },
       // { to: "/admin/transactions/revenue", label: "Revenue Analytics", icon: TrendingUp },
       // { to: "/admin/transactions/commissions", label: "Commission Tracking", icon: BarChart3 },
       // { to: "/admin/transactions/payouts", label: "Owner Payouts", icon: Upload },
      ],
    },

    // Review & Rating Management
    {
      label: "Reviews & Ratings",
      icon: Star,
      key: "reviews",
      subItems: [
        { to: "/admin/reviews", label: "All Reviews", icon: Star },
       // { to: "/admin/reviews/pending", label: "Pending Moderation", icon: Eye },
       // { to: "/admin/reviews/reported", label: "Reported Reviews", icon: AlertTriangle },
       // { to: "/admin/reviews/analytics", label: "Rating Analytics", icon: BarChart3 },
      ],
    },

    // Communication & Support
    // {
    //   label: "Communication",
    //   icon: MessageSquare,
    //   key: "communication",
    //   subItems: [
    //     { to: "/admin/messages", label: "Support Messages", icon: MessageSquare },
    //     { to: "/admin/notifications", label: "Push Notifications", icon: Bell },
    //     { to: "/admin/announcements", label: "Announcements", icon: FileText },
    //     { to: "/admin/feedback", label: "User Feedback", icon: Star },
    //   ],
    // },

    // Analytics & Reports
    {
      label: "Analytics & Reports",
      icon: BarChart3,
      key: "analytics",
      subItems: [
        { to: "/admin/analytics", label: "Platform Analytics", icon: BarChart3 },
        { to: "/admin/analytics/usage", label: "Usage Statistics", icon: TrendingUp },
        { to: "/admin/analytics/performance", label: "Performance Metrics", icon: Eye },
        { to: "/admin/reports", label: "Custom Reports", icon: FileText },
        { to: "/admin/reports/export", label: "Data Export", icon: Download },
      ],
    },

    // System Management
    // {
    //   label: "System Settings",
    //   icon: Settings,
    //   key: "system",
    //   subItems: [
    //     { to: "/admin/settings", label: "General Settings", icon: Settings },
    //     { to: "/admin/settings/pricing", label: "Platform Pricing", icon: DollarSign },
    //     { to: "/admin/settings/features", label: "Feature Toggles", icon: Filter },
    //     { to: "/admin/settings/maintenance", label: "System Maintenance", icon: AlertTriangle },
    //     { to: "/admin/settings/backup", label: "Data Backup", icon: Shield },
    //   ],
    // },
  ];

  const renderNavItem = (item) => {
    if (item.subItems) {
      const isOpen = openSections[item.key];
      
      return (
        <div key={item.key} className="mb-1">
          <button
            onClick={() => toggleSection(item.key)}
            className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
              location.pathname.includes(item.key) 
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md" 
                : "text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-700"
            }`}
          >
            <div className="flex items-center">
              <item.icon size={20} className="mr-3" />
              <span>{item.label}</span>
              {item.key === 'turfs' && (
                <span className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full font-semibold">
                  40+
                </span>
              )}
            </div>
            {isOpen ? (
              <ChevronUp size={16} className="transition-transform duration-200" />
            ) : (
              <ChevronDown size={16} className="transition-transform duration-200" />
            )}
          </button>
          
          {isOpen && (
            <div className="mt-2 ml-4 space-y-1 border-l-2 border-green-100 pl-4">
              {item.subItems.map((subItem) => (
                <Link
                  key={subItem.to}
                  to={subItem.to}
                  className={`flex items-center px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
                    location.pathname === subItem.to
                      ? "bg-green-100 text-green-700 border-l-2 border-green-500"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-600"
                  }`}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      toggleSidebar();
                    }
                  }}
                >
                  <subItem.icon size={16} className="mr-2" />
                  <span>{subItem.label}</span>
                  {subItem.to === "/admin/turfs" && (
                    <span className="ml-auto px-2 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full font-semibold">
                      40+
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.to}
        to={item.to}
        className={`flex items-center px-4 py-3 mb-1 text-sm font-medium rounded-lg transition-all duration-200 ${
          location.pathname === item.to
            ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
            : "text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-700"
        }`}
        onClick={() => {
          if (window.innerWidth < 1024) {
            toggleSidebar();
          }
        }}
      >
        <item.icon size={20} className="mr-3" />
        <div className="flex flex-col items-start">
          <span>{item.label}</span>
          {item.description && (
            <span className="text-xs opacity-70 mt-1">{item.description}</span>
          )}
        </div>
      </Link>
    );
  };

  return (
    <aside
      className={`${className} bg-gradient-to-b from-white via-green-50/30 to-emerald-50/30 backdrop-blur-md overflow-y-auto fixed lg:static
        w-72 transition-all duration-300 ease-in-out z-30 lg:z-0 min-h-screen border-r border-green-100/50 shadow-lg`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-green-100/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
            <Shield size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Admin Panel
            </h2>
            <p className="text-xs text-gray-500">TurfSpot Management</p>
          </div>
        </div>
        <button 
          onClick={toggleSidebar} 
          className="lg:hidden p-2 rounded-lg hover:bg-green-100 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Quick Stats */}
      <div className="p-4 border-b border-green-100/50">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-green-100/50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-green-600">40+</div>
            <div className="text-xs text-gray-600">Turfs</div>
          </div>
          <div className="bg-emerald-100/50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-emerald-600">Live</div>
            <div className="text-xs text-gray-600">System</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navItems.map(renderNavItem)}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-green-100/50 mt-auto">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 text-white">
          <h4 className="font-semibold text-sm mb-2">Quick Actions</h4>
          <div className="space-y-2">
            <Link 
              to="/admin/add-turf"
              className="flex items-center text-sm hover:bg-white/20 rounded-lg p-2 transition-colors"
            >
              <Plus size={16} className="mr-2" />
              Add Turf
            </Link>
            <Link 
              to="/admin/bookings/today"
              className="flex items-center text-sm hover:bg-white/20 rounded-lg p-2 transition-colors"
            >
              <Calendar size={16} className="mr-2" />
              Today's Bookings
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;