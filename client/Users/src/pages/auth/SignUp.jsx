import { Link } from "react-router-dom";
import FormField from "../../components/common/FormField";
import useSignUpForm from "../../hooks/useSignUpForm";
import Button from "../../components/common/Button";

const SignUp = () => {
  const { register, handleSubmit, errors, onSubmit, loading } = useSignUpForm();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-8 w-40 h-40 bg-green-100 rounded-full opacity-20 animate-pulse blur-xl"></div>
        <div className="absolute top-56 right-20 w-32 h-32 bg-emerald-100 rounded-full opacity-30 animate-bounce blur-lg" style={{ animationDelay: "1s" }}></div>
        <div className="absolute bottom-36 left-1/4 w-24 h-24 bg-lime-100 rounded-full opacity-25 animate-pulse blur-lg" style={{ animationDelay: "2s" }}></div>
        <div className="absolute bottom-20 right-1/3 w-36 h-36 bg-green-200 rounded-full opacity-15 animate-pulse blur-xl" style={{ animationDelay: "3s" }}></div>
      </div>

      {/* Animated Grass Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grassPatternSign" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10" stroke="#22c55e" strokeWidth="0.5" fill="none">
                <animate attributeName="d" dur="4s" repeatCount="indefinite"
                  values="M2,10 Q5,5 8,10 M4,10 Q7,3 10,10;M2,10 Q5,7 8,10 M4,10 Q7,5 10,10;M2,10 Q5,5 8,10 M4,10 Q7,3 10,10"/>
              </path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grassPatternSign)"/>
        </svg>
      </div>

      {/* Main SignUp Card */}
      <div className="w-full max-w-md relative z-10">
        {/* Card Glow Effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-3xl blur-xl opacity-30 animate-pulse"></div>

        {/* SignUp Card */}
        <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl border border-green-100/50 overflow-hidden animate-fadeInUp">
          {/* Top Gradient Bar */}
          <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500"></div>

          {/* Card Body */}
          <div className="card-body p-8">
            {/* Header with Icon */}
            <div className="text-center mb-8">
              <div className="relative inline-block mb-4 group">
                 {/* <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto group-hover:scale-110 transition-transform duration-300">
                   <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14v7M6 21h12" />
                  </svg> 
                </div>  */}
                <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>

              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-lime-600 bg-clip-text text-transparent mb-2">
                Create Account
              </h2>
              <p className="text-gray-600">Join us and start booking your turf easily!</p>
            </div>

            {/* SignUp Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div className="relative group">
                  <FormField
                    label="Full Name"
                    name="name"
                    type="text"
                    register={register}
                    error={errors.name}
                  />
                </div>

                <div className="relative group">
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email}
                  />
                </div>

                <div className="relative group">
                  <FormField
                    label="Password"
                    name="password"
                    type="password"
                    register={register}
                    error={errors.password}
                  />
                </div>

                <div className="relative group">
                  <FormField
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    register={register}
                    error={errors.confirmPassword}
                  />
                </div>
              </div>

              {/* Terms checkbox (optional) */}
              <div className="flex items-center gap-3 text-sm">
                {/* <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="checkbox checkbox-sm border-green-300 hover:border-green-400" />
                  <span className="text-gray-600">I agree to the <Link to="/terms" className="text-green-600 hover:underline">Terms & Conditions</Link></span>
                </label> */}
              </div>

              {/* Enhanced Submit Button */}
              <div className="form-control mt-2">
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
                        Creating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 .552-.448 1-1 1H7v4a1 1 0 001 1h6a1 1 0 001-1v-4h-4c-.552 0-1-.448-1-1V6a1 1 0 00-1-1h-2" />
                        </svg>
                        Sign Up
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {/* Footer area */}
            <div className="text-center mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-green-600 hover:text-green-700 transition-colors hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animations & theme overrides */}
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
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.08) !important;
        }

        :global(.form-control .label-text) {
          color: #374151;
          font-weight: 600;
        }

        /* Custom backdrop blur for broader browser support */
        .backdrop-blur-md {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>
    </div>
  );
};

export default SignUp;
