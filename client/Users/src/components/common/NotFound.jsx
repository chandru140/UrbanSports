import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const NotFound = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-green-100/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl animate-pulse delay-200"></div>

      {/* Content */}
      <div className="relative z-10 text-center p-10 rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-green-100 animate-fadeIn">
        <h1 className="text-9xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent animate-bounce-slow">
          404
        </h1>
        <p className="text-2xl font-semibold mt-6 text-gray-800 animate-slideIn">
          Oops! Page not found
        </p>
        <p className="text-lg text-gray-600 mt-3 mb-8 animate-fadeIn delay-200">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to={isLoggedIn ? "/auth" : "/"}
          className="btn px-8 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300 animate-fadeIn delay-300"
        >
          ⬅ Go Back Home
        </Link>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.5s infinite;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
