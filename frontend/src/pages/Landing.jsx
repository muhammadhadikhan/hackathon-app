import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Activity, Shield, Sun, Moon } from "lucide-react";

const Landing = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Save and apply dark mode when toggled
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-sky-100 dark:bg-sky-900 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-sky-500" />
            </div>
            <span className="text-2xl font-bold">
              <span className="text-sky-500">Health</span>Mate
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>

            <Link
              to="/login"
              className="px-4 py-2 font-medium rounded-lg text-sky-600 border border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-900 transition-all"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center py-24 px-6 bg-gradient-to-b from-sky-50 to-white dark:from-gray-800 dark:to-gray-900 transition-all">
        <h1 className="text-5xl font-extrabold mb-6 leading-tight">
          Track Your <span className="text-sky-600">Health Smarter</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
          HealthMate helps you manage reports, vitals, and progress — all in one
          intelligent dashboard. Stay informed, stay healthy.
        </p>
        <div className="flex gap-4">
          <Link
            to="/signup"
            className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-lg transition"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 border border-sky-500 text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900 rounded-lg text-lg transition"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-all">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Everything You Need For a Healthier Life
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-gradient-to-br from-sky-50 to-white dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <FileText className="w-10 h-10 text-sky-500 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Upload Reports</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Upload your lab reports and access them anytime, anywhere — securely.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-white dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <Activity className="w-10 h-10 text-emerald-500 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Monitor Vitals</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Keep track of BP, sugar, and weight — visualize changes over time easily.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
              <Shield className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Secure Data</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Your health data is encrypted and protected with the latest security standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-6">
        <div className="container mx-auto px-6 text-center text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} HealthMate. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
