import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../store/slices/authSlice";
import toast from "react-hot-toast";
import {
  Heart, Mail, Lock, User, Loader, AlertCircle,
  CheckCircle, Shield, FileText, Activity
} from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

// Validation Schema
const registerValidationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Please confirm your password"),
});

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values) => {
      try {
        await dispatch(register({
          name: values.name,
          email: values.email,
          password: values.password,
        })).unwrap();
        toast.success("✅ Account created successfully!");
        navigate("/dashboard");
      } catch (error) {
        toast.error(error || "❌ Registration failed");
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 flex text-gray-100">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-sky-600 to-emerald-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <span className="text-4xl font-bold text-white">
              Health<span className="text-emerald-200">Mate</span>
            </span>
          </Link>

          <div className="space-y-8">
            <h1 className="text-5xl font-bold text-white leading-tight">
              Start Your Health Journey Today
            </h1>
            <p className="text-lg text-emerald-100">
              Sehat ka Smart Dost 💚
            </p>
            <p className="text-white/80">
              Join thousands of users managing their health records with AI-powered insights
            </p>

            <div className="space-y-4">
              {[{
                icon: FileText,
                title: "Upload Medical Reports",
                desc: "AI reads and explains your reports",
              }, {
                icon: Activity,
                title: "Track Your Vitals",
                desc: "Monitor BP, sugar, weight & more",
              }, {
                icon: Shield,
                title: "100% Secure & Private",
                desc: "Your data is encrypted and safe",
              }].map(({ icon: Icon, title, desc }, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl hover:bg-white/20 transition">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{title}</h3>
                    <p className="text-white/70 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="relative z-10 text-white/70 text-sm mt-8 italic">
          “Managing health records has never been this easy!”
        </p>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-950">
        <div className="w-full max-w-md bg-gray-900/80 p-8 rounded-2xl shadow-2xl border border-gray-800">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            Create Account
          </h2>

          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {/* Input Fields */}
            {[
              { name: "name", label: "Full Name", icon: User, type: "text", placeholder: "Your Name" },
              { name: "email", label: "Email", icon: Mail, type: "email", placeholder: "your@email.com" },
              { name: "password", label: "Password", icon: Lock, type: "password", placeholder: "••••••••" },
              { name: "confirmPassword", label: "Confirm Password", icon: Lock, type: "password", placeholder: "••••••••" },
            ].map(({ name, label, icon: Icon, type, placeholder }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
                <div className="relative">
                  <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type={type}
                    name={name}
                    value={formik.values[name]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder={placeholder}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800 border focus:ring-2 focus:ring-sky-500 outline-none text-gray-100
                      ${formik.touched[name] && formik.errors[name] ? "border-red-500" : "border-gray-700"}`}
                  />
                </div>
                {formik.touched[name] && formik.errors[name] && (
                  <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formik.errors[name]}
                  </p>
                )}
              </div>
            ))}

            {/* Button */}
            <button
              type="submit"
              disabled={loading || !formik.isValid || !formik.dirty}
              className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-600 hover:to-emerald-600 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" /> Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-sky-400 hover:text-sky-300 font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
