import useLoginForm from "@hooks/useLoginForm";
import { Link } from "react-router-dom";
import { Button, FormField } from "@components/common";
import { motion } from "framer-motion";

const Login = () => {
  const { register, handleSubmit, errors, onSubmit, loading } = useLoginForm();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="card w-full max-w-md bg-base-100 shadow-2xl rounded-2xl border border-green-300"
      >
        <div className="card-body p-8">
          {/* Title */}
          <motion.h2
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-3xl font-bold text-center text-green-600"
          >
            Welcome Admin
          </motion.h2>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <FormField
              label="Email"
              name="email"
              type="email"
              register={register}
              error={errors.email}
            />
            <FormField
              label="Password"
              name="password"
              type="password"
              register={register}
              error={errors.password}
            />

            {/* Submit Button */}
            <div className="form-control mt-6">
              <Button
                type="submit"
                className="btn-primary bg-green-600 border-none hover:bg-green-700 text-white font-semibold shadow-md"
                loading={loading}
              >
                Login
              </Button>
            </div>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-sm">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-green-600 hover:text-green-700 transition-colors"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
