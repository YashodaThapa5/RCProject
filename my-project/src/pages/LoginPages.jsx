import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../utils/Validate";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/apiRequest";
import { useAuth } from "../context/AuthContext";
import { getUserRole } from "../utils/tokenUtils";
import toast from "react-hot-toast";

const LoginPages = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  // LOGIN FUNCTION
  const handleLogin = async (data) => {
    console.log("Form submitted:", data);

    try {
      const response = await apiRequest.post("/api/auth/login/", data);

      console.log("API RESPONSE:", response);

      const { refresh, access } = response.data;

      // save tokens
      login(access, refresh);

      const userRole = getUserRole(access);

      toast.success("Login successful!");

      if (userRole && userRole.toLowerCase() === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      const message =
        error?.response?.data?.detail || "Invalid username or password";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Log In
        </h2>

        {/* FORM */}
        <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
          {/* USERNAME */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Username
            </label>

            <input
              {...register("username")}
              type="text"
              placeholder="john_doe"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
            />

            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-1 text-slate-700 font-medium">
              Password
            </label>

            <input
              {...register("password")}
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition"
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* REGISTER LINK */}
        <p className="text-center text-slate-500 text-sm mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-slate-700 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPages;
