import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close on outside click and Escape key
  useEffect(() => {
    function handleDocClick(e) {
      if (!isMenuOpen) return;
      const target = e.target;
      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) {
        // clicked inside menu or on button - ignore
        return;
      }
      setIsMenuOpen(false);
    }

    function handleEsc(e) {
      if (e.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("click", handleDocClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("click", handleDocClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Navbar */}
      <div className="navbar bg-gradient-to-r from-white/95 via-green-50/95 to-emerald-50/95 backdrop-blur-md fixed top-0 z-50 shadow-lg border-b border-green-100/50 animate-slide-in-top">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-2 -right-10 w-32 h-32 bg-gradient-to-br from-green-100/30 to-emerald-100/30 rounded-full blur-xl"></div>
          <div className="absolute -top-4 -left-8 w-24 h-24 bg-gradient-to-br from-lime-100/20 to-green-100/20 rounded-full blur-lg"></div>
        </div>

        {/* Left: Logo + Mobile hamburger */}
        <div className="navbar-start relative z-10">
          <button
            ref={buttonRef}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="btn btn-ghost lg:hidden hover:bg-green-100/50 transition-all duration-300"
            onClick={() => setIsMenuOpen(prev => !prev)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-6 w-6 text-green-700 transition-transform duration-300 ${isMenuOpen ? "rotate-90" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </button>

          {/* Mobile menu (controlled) */}
          {isMenuOpen && (
  <ul
    ref={menuRef}
    className="absolute left-2 top-full mt-3 p-3 shadow-xl bg-gradient-to-br from-white via-green-50 to-emerald-50 backdrop-blur-md border border-green-100 rounded-2xl w-56 animate-fadeIn space-y-2"
    style={{
      boxShadow:
        "0 20px 25px -5px rgba(34, 197, 94, 0.1), 0 10px 10px -5px rgba(34, 197, 94, 0.04)",
    }}
  >
    <li>
      <Link
        to="/"
        onClick={() => setIsMenuOpen(false)}
        className="block text-black hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-800 transition-all duration-300 rounded-xl font-medium px-4 py-3"
      >
        🏠 Home
      </Link>
    </li>
    <li>
      <Link
        to="/turfs"
        onClick={() => setIsMenuOpen(false)}
        className="block text-black hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-800 transition-all duration-300 rounded-xl font-medium px-4 py-3"
      >
        🏟️ Turfs
      </Link>
    </li>
  </ul>
)}


          {/* Logo */}
          <Link
            to="/"
            className="btn btn-ghost normal-case text-xl hover:bg-gradient-to-r hover:from-green-100/50 hover:to-emerald-100/50 transition-all duration-300 group ml-2"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <img src="xx.png" alt="Urban Sports" className="h-10 w-10 mask mask-squircle relative z-10 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent font-bold ml-2 group-hover:scale-105 transition-transform duration-300">
              Urban Sports
            </span>
          </Link>
        </div>

        {/* Right side controls */}
        <div className="navbar-end gap-5 relative z-10">
          {/* Desktop links (moved to right) */}
          <ul className="hidden lg:flex menu menu-horizontal px-1 gap-2">
            <li>
              <Link to="/" className="text-black hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-800 transition-all duration-300 rounded-xl font-medium px-4 py-2">
                Home
              </Link>
            </li>
            <li>
              <Link to="/turfs" className="text-black hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-800 transition-all duration-300 rounded-xl font-medium px-4 py-2">
                Turfs
              </Link>
            </li>
          </ul>

          {/* Login Button */}
          <Link
            to="/login"
            className="btn btn-ghost hover:btn-outline border-2 border-transparent hover:border-green-400 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 text-black hover:text-green-700 transition-all duration-300 rounded-full px-6 font-semibold relative group overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Login
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-10 rounded-full"></div>
          </Link>
        </div>
      </div>

      {/* Animations (keep as before) */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        @keyframes slide-in-top {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-in-top { animation: slide-in-top 0.5s ease-out; }
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>
    </>
  );
};

export default Navbar;
