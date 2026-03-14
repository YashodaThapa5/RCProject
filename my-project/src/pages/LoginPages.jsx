import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../utils/Validate";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/apiRequest";
import { useAuth } from "../context/AuthContext";
import { getUserRole } from "../utils/tokenUtils";
import toast from "react-hot-toast";

const LoginPages = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (data) => {
    try {
      const response = await apiRequest.post("/api/auth/login/", data);
      const { refresh, access } = response.data;

      // Store tokens and update auth state
      login(access, refresh);

      // Check user role and redirect accordingly
      const userRole = getUserRole(access);

      toast.success("Login successful!");

      if (userRole === "admin" || userRole === "Admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-slate-50 shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Log In
        </h2>

        <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Username
            </label>
            <input
              {...register("username", { required: "Username is required" })}
              type="text"
              placeholder="john_doe"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-slate-50"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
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

          {/* Submit Button */}
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 mt-3 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition duration-300"
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-slate-500 text-sm mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-slate-700 font-medium cursor-pointer hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPages;
