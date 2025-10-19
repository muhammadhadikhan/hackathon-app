import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/slices/authSlice";
import toast from "react-hot-toast";
import {
  Heart,
  Mail,
  Lock,
  Loader,
  AlertCircle,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

const loginValidationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      try {
        await dispatch(login(values)).unwrap();
        toast.success("✅ Welcome back! / Khush Amdeed!");
        navigate("/dashboard");
      } catch (error) {
        toast.error(error || "❌ Login failed / Login nahi ho saka");
      }
    },
  });

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-gray-950 to-sky-950 text-gray-100 transition-all duration-500">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-gradient-to-br from-sky-700 to-emerald-700 relative overflow-hidden">
        {/* Glass effect overlay */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-md"></div>

        <div className="relative z-10 space-y-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-10">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <span className="text-4xl font-bold text-white">
              Health<span className="text-sky-200">Mate</span>
            </span>
          </Link>

          {/* Headline */}
          <div>
            <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
              Welcome Back! 👋
            </h1>
            <p className="text-lg text-sky-100 font-medium">
              Aapki Sehat, Hamari Zimmedari 💚
            </p>
            <p className="text-white/80 mt-4 text-base">
              Continue managing your health records with ease and confidence.
            </p>
          </div>

          {/* Quick Features */}
          <div className="space-y-4 mt-8">
            {[
              { icon: <Sparkles className="text-yellow-400" />, title: "AI-Powered Insights", desc: "Get instant health analysis" },
              { icon: <TrendingUp className="text-emerald-300" />, title: "Track Progress", desc: "Monitor your health journey" },
              { icon: <Clock className="text-sky-300" />, title: "Save Time", desc: "Access reports anytime, anywhere" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <div className="bg-white/20 p-2 rounded-lg">{item.icon}</div>
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Small quote */}
          <div className="mt-10 text-white/70 text-sm italic">
            “HealthMate has made managing my diabetes so much easier. I can track everything in one place!”
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-white/60 text-sm text-center mt-10">
          © 2025 HealthMate. All rights reserved.
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="bg-sky-100 p-3 rounded-full">
                <Heart className="w-10 h-10 text-sky-500" />
              </div>
            </Link>
            <h1 className="text-3xl font-bold text-white">
              Welcome to <span className="text-sky-400">HealthMate</span>
            </h1>
            <p className="text-gray-400 mt-2">Sign in to access your health dashboard</p>
          </div>

          {/* Form Card */}
          <div className="bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-gray-700">
            <form onSubmit={formik.handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-800 text-gray-100 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none ${
                      formik.touched.email && formik.errors.email
                        ? "border-red-500"
                        : "border-gray-600"
                    }`}
                    placeholder="your@email.com"
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formik.errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-800 text-gray-100 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none ${
                      formik.touched.password && formik.errors.password
                        ? "border-red-500"
                        : "border-gray-600"
                    }`}
                    placeholder="••••••••"
                  />
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formik.errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || !formik.isValid || !formik.dirty}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-lg font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            <p className="text-center text-gray-400 mt-6">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-sky-400 hover:text-sky-300 font-semibold"
              >
                Create Account
              </Link>
            </p>
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            <Link to="/" className="hover:text-sky-400 flex items-center justify-center gap-2">
              ← Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
