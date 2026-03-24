import { yupResolver } from "@hookform/resolvers/yup";
import { registrationSchema } from "../utils/Validate";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/apiRequest";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registrationSchema),
  });

  const navigate = useNavigate();

  const handleRegister = async (data) => {
    try {
      const response = await apiRequest.post("/api/auth/register/", data);
      toast.success(response.data.message || "Registration successful!");
      navigate("/login");
    } catch (error) {
      const errors = error.response?.data;
      if (errors) {
        Object.keys(errors).forEach((key) => {
          toast.error(errors[key][0]);
        });
      } else {
        toast.error("Registration failed. Please try again.");
      }

      console.error(errors);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900  bg-cover bg-center">
      <div className="bg-slate-50 shadow-2xl rounded-2xl p-10 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-5">
          {/* First & Last Name side by side */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block mb-1 text-slate-700 font-medium">
                First Name
              </label>
              <input
                {...register("first_name", {
                  required: "First name is required",
                })}
                type="text"
                placeholder="First Name"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.first_name.message}
                </p>
              )}
            </div>
            <div className="flex-1">
              <label className="block mb-1 text-slate-700 font-medium">
                Last Name
              </label>
              <input
                {...register("last_name", {
                  required: "Last name is required",
                })}
                type="text"
                placeholder="Last Name"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.last_name.message}
                </p>
              )}
            </div>
          </div>

          {/* username */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Username
            </label>
            <input
              {...register("username", { required: "Username is required" })}
              type="text"
              placeholder="Enter Username"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Email
            </label>
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Enter Email"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Password
            </label>
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Confirm Password
            </label>
            <input
              {...register("confirm_password", {
                required: "Please confirm your password",
              })}
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
            />
            {errors.confirm_password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirm_password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 mt-3 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition duration-300"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-500 text-sm mt-5">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-slate-700 font-medium cursor-pointer hover:underline"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};
export default RegisterPage;
