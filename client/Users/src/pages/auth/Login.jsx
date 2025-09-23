import useLoginForm from "../../hooks/useLoginForm";
import FormField from "../../components/common/FormField";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

const Login = () => {
  const { register, handleSubmit, errors, onSubmit, loading } = useLoginForm();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center p-4 overflow-hidden relative">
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

      {/* Main Login Card */}
      <div className="w-full max-w-md relative z-10">
        {/* Card Glow Effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
        
        {/* Login Card */}
        <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100/50 overflow-hidden animate-fadeInUp">
          {/* Top Gradient Bar */}
          <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>
          
          {/* Card Body */}
          <div className="card-body p-8">
            {/* Header with Icon */}
            <div className="text-center mb-8">
              <div className="relative inline-block mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h2>
              <p className="text-gray-600">Sign in to continue to UrbanSports</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Enhanced Form Fields */}
              <div className="relative group">
                  <FormField
                    label="Email"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email}
                    className="input input-bordered w-full rounded-xl border-green-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white/90 text-gray-800 placeholder-gray-400"
                  />
                </div>

                <div className="relative group">
                  <FormField
                    label="Password"
                    name="password"
                    type="password"
                    register={register}
                    error={errors.password}
                    className="input input-bordered w-full rounded-xl border-green-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white/90 text-gray-800 placeholder-gray-400"
                  />
                </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="checkbox checkbox-sm border-green-300 [--chkbg:theme(colors.green.500)] [--chkfg:white] hover:border-green-400 transition-colors" 
                  />
                  <span className="text-gray-600 group-hover:text-green-600 transition-colors">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-green-600 hover:text-green-700 font-medium transition-colors hover:underline">
                  Forgot password?
                </Link>
              </div>

              {/* Enhanced Submit Button */}
              <div className="form-control mt-8">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                  <Button 
                    type="submit" 
                    className="btn-primary w-full relative bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-none text-white font-semibold py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300" 
                    loading={loading}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Signing In...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        Sign In
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {/* Divider */}
            {/* <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent"></div>
              <span className="text-sm text-gray-500 bg-white px-3">or</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent"></div>
            </div> */}

            {/* Social Login Options */}
            {/* <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-200 rounded-full hover:bg-gray-50 hover:border-green-300 transition-all duration-300 group">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-gray-700 font-medium group-hover:text-green-600 transition-colors">Continue with Google</span>
              </button>
            </div> */}

            {/* Sign Up Link */}
            <div className="text-center mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
              <p className="text-gray-600">
                Don't have an account?{" "}
                <Link 
                  to="/signup" 
                  className="font-semibold text-green-600 hover:text-green-700 transition-colors hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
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
          animation: fadeInUp 0.8s ease-out;
        }

        /* Enhanced form field styles */
        :global(.form-control) {
          margin-bottom: 1rem;
        }

        :global(.form-control input:focus) {
          border-color: #10b981 !important;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
        }

        :global(.form-control label) {
          color: #374151;
          font-weight: 600;
        }

        /* Custom backdrop blur */
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>
    </div>
  );
};

export default Login;