import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ThemeSwitcher from "../common/ThemeSwitcher.jsx";

const GuestNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants = {
    hidden: { x: "100%" },
    visible: { x: 0 },
    exit: { x: "100%" },
  };

  return (
    <nav className="navbar bg-base-100 fixed top-0 z-50 shadow-md px-4 sm:px-6 lg:px-12">
      {/* Left Section (Logo + Mobile Menu Button) */}
      <div className="navbar-start flex items-center gap-3">
        {/* Mobile Menu Button */}
        <button
          className="btn btn-ghost lg:hidden"
          onClick={() => setIsOpen(true)}
          aria-label="Open Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Logo */}
        <Link
          to="/"
          className="btn btn-ghost normal-case text-xl flex items-center gap-2"
        >
          <img
            src="/xx.png"
            alt="UrbanSports Logo"
            className="h-10 w-10 mask mask-squircle"
          />
          <span className="font-bold tracking-wide">UrbanSports</span>
        </Link>
      </div>

      {/* Center Links (Desktop Only) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium gap-6">
          <li>
            <Link
              to="/"
              className="hover:text-primary transition-colors duration-300"
            >
              Home
            </Link>
          </li>
        </ul>
      </div>

      {/* Right Section (Theme + Auth Buttons) */}
      <div className="navbar-end flex gap-2 sm:gap-4">
        <ThemeSwitcher />
        <Link
          to="/signup"
          className="btn btn-primary rounded-full px-4 sm:px-5 shadow-md transition-transform hover:scale-105"
        >
          Sign Up
        </Link>
        <Link
          to="/login"
          className="btn btn-outline btn-primary rounded-full px-4 sm:px-5 shadow-md transition-transform hover:scale-105"
        >
          Login
        </Link>
      </div>

      {/* Mobile Menu (Animated Slide In) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 right-0 w-3/4 sm:w-2/3 h-full bg-base-100 shadow-lg z-50 flex flex-col p-6"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "tween", duration: 0.3 }}
          >
            {/* Close Button */}
            <button
              className="self-end mb-6 btn btn-ghost"
              onClick={() => setIsOpen(false)}
              aria-label="Close Menu"
            >
              ✕
            </button>

            {/* Mobile Nav Links */}
            <ul className="flex flex-col gap-6 text-lg font-medium">
              <li>
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-primary rounded-full px-5 shadow-md"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-outline btn-primary rounded-full px-5 shadow-md"
                >
                  Login
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default GuestNavbar;
