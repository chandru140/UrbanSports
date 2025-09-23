import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice.js";
import { useDispatch } from "react-redux";
import { useState, useEffect, useRef } from "react";

export default function AuthNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
  };

  // Close menu when clicking 

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Navbar */}
      <div className="navbar bg-gradient-to-r from-white/95 via-green-50/95 to-emerald-50/95 backdrop-blur-md fixed top-0 z-50 shadow-lg border-b border-green-100/50 animate-slide-in-top">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-2 -right-10 w-32 h-32 bg-gradient-to-br from-green-100/30 to-emerald-100/30 rounded-full blur-xl"></div>
          <div className="absolute -top-4 -left-8 w-24 h-24 bg-gradient-to-br from-lime-100/20 to-green-100/20 rounded-full blur-lg"></div>
        </div>

        {/* Navbar Start - Logo + Mobile menu */}
        <div className="navbar-start relative z-10" ref={menuRef}>
          <div className="dropdown">
            <label
              tabIndex={0}
              className="btn btn-ghost lg:hidden hover:bg-green-100/50 transition-all duration-300"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 text-green-700 transition-transform duration-300 ${
                  isMenuOpen ? "rotate-90" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>

            {/* Mobile dropdown menu */}
            {isMenuOpen && (
              <ul
                className="absolute left-2 top-full mt-3 p-3 shadow-xl bg-gradient-to-br from-white via-green-50 to-emerald-50 backdrop-blur-md border border-green-100 rounded-2xl w-56 animate-fadeIn space-y-2"
                style={{
                  boxShadow:
                    "0 20px 25px -5px rgba(34, 197, 94, 0.1), 0 10px 10px -5px rgba(34, 197, 94, 0.04)",
                }}
              >
                <li>
                  <Link
                    to="/auth"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-black px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 transition-all duration-300"
                  >
                    🏠 Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/auth/turfs"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-black px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 transition-all duration-300"
                  >
                    🏟️ Turfs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/auth/booking-history"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-black px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 transition-all duration-300"
                  >
                    📖 My Bookings
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left text-red-600 px-4 py-3 rounded-xl hover:bg-red-50 transition-all duration-300"
                  >
                    🚪 Logout
                  </button>
                </li>
              </ul>
            )}
          </div>

          {/* Logo */}
          <Link
            to="/auth"
            className="btn btn-ghost normal-case text-xl hover:bg-gradient-to-r hover:from-green-100/50 hover:to-emerald-100/50 transition-all duration-300 group"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <img
                src="/xx.png"
                alt="UrbanSports"
                className="h-10 w-10 mask mask-squircle relative z-10 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent font-bold ml-2 group-hover:scale-105 transition-transform duration-300">
              Urban Sports
            </span>
          </Link>
        </div>

        {/* Right Side Menu + Logout */}
        <div className="navbar-end gap-6 relative z-10">
          <ul className="hidden lg:flex menu menu-horizontal px-1 gap-2">
            <li>
              <Link to="/auth" className="px-4 py-2 text-black relative group">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/auth/turfs"
                className="px-4 py-2 text-black relative group"
              >
                Turfs
              </Link>
            </li>
            <li>
              <Link
                to="/auth/booking-history"
                className="px-4 py-2 text-black relative group"
              >
                My Bookings
              </Link>
            </li>
          </ul>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="btn btn-ghost hover:btn-outline border-2 border-transparent hover:border-green-400 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 text-black hover:text-green-700 transition-all duration-300 rounded-full px-6 font-semibold relative group overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg
                className="w-4 h-4 group-hover:scale-110 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                />
              </svg>
              Logout
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-10"></div>
          </button>
        </div>
      </div>
    </>
  );
}
