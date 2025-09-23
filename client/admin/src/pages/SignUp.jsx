import { Link } from "react-router-dom";
import useSignUpForm from "@hooks/useSignUpForm";
import { Button, FormField } from "@components/common";
import { motion } from "framer-motion";

const SignUp = () => {
  const { register, handleSubmit, errors, onSubmit, loading } = useSignUpForm();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="card w-full max-w-4xl bg-base-100 shadow-2xl rounded-2xl border border-green-300"
      >
        <div className="card-body p-6 md:p-10">
          {/* Title */}
          <motion.h2
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-3xl font-bold text-center text-green-600 mb-6"
          >
            Create Your Account ✨
          </motion.h2>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name + Phone */}
            <div className="grid lg:grid-cols-2 gap-4">
              <FormField
                label="Name"
                name="name"
                type="text"
                register={register}
                error={errors.name}
              />
              <FormField
                label="Phone Number"
                name="phone"
                type="text"
                register={register}
                error={errors.phone}
              />
            </div>

            {/* Email */}
            <FormField
              label="Email"
              name="email"
              type="email"
              register={register}
              error={errors.email}
            />

            {/* Password + Confirm */}
            <div className="grid lg:grid-cols-2 gap-4">
              <FormField
                label="Password"
                name="password"
                type="password"
                register={register}
                error={errors.password}
              />
              <FormField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                register={register}
                error={errors.confirmPassword}
              />
            </div>

            {/* Submit Button */}
            <div className="form-control mt-8">
              <Button
                type="submit"
                className="btn-primary w-full bg-green-600 border-none hover:bg-green-700 text-white font-semibold shadow-md"
                loading={loading}
              >
                Sign Up
              </Button>
            </div>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-green-600 hover:text-green-700 transition-colors"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
