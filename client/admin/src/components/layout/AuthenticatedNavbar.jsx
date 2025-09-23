import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import ThemeSwitcher from "../common/ThemeSwitcher.jsx";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@redux/slices/authSlice.js";
import { motion } from "framer-motion";

const AuthenticatedNavbar = ({ toggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = useSelector((state) => state?.auth?.role);

  const path = role === "admin" ? "/admin" : "/owner";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
  };

  // Animation variants
  const navVariants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="navbar bg-base-100 fixed top-0 z-50 shadow-md"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Left side */}
      <div className="navbar-start">
        <button className="btn btn-ghost lg:hidden" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>

        <Link
          to={path}
          className="btn btn-ghost normal-case text-xl max-sm:p-0 flex items-center gap-2"
        >
          <motion.img
            src="/xx.png"
            alt="UrbanSports"
            className="h-10 w-10 mask mask-squircle"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            UrbanSports
          </motion.span>
        </Link>
      </div>

      {/* Right side */}
      <div className="navbar-end flex items-center gap-3">
        <ThemeSwitcher />
        <motion.button
          className="btn btn-primary btn-outline"
          onClick={handleLogout}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Logout
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AuthenticatedNavbar;
