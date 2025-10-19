import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { getReports } from "../store/slices/reportSlice";
import { getVitals } from "../store/slices/vitalsSlice";
import {
  FileText,
  Activity,
  Upload,
  LogOut,
  Calendar,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { reports, loading: reportsLoading } = useSelector((state) => state.reports);
  const { vitals, loading: vitalsLoading } = useSelector((state) => state.vitals);

  useEffect(() => {
    dispatch(getReports({ limit: 5 }));
    dispatch(getVitals({ limit: 5 }));
  }, [dispatch]);

  const handleLogout = async () => {
    await dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/");
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-gray-100">
      {/* Header */}
      <header className="backdrop-blur-md bg-white/10 border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="bg-sky-600/30 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-sky-400" />
            </div>
            <span className="text-2xl font-bold tracking-wide">
              <span className="text-sky-400">Health</span>Mate
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="text-gray-300 font-medium hidden sm:block">
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-6 py-10 space-y-10">
        {/* Welcome Section */}
        <section>
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="text-sky-400">{user?.name}</span> 👋
          </h1>
          <p className="text-gray-400">
            Track your health progress with elegance.
          </p>
        </section>

        {/* Quick Actions */}
        <section className="grid md:grid-cols-3 gap-6">
          {[
            {
              to: "/upload",
              icon: Upload,
              title: "Upload Report",
              desc: "Add your latest medical report.",
              color: "sky",
            },
            {
              to: "/add-vitals",
              icon: Activity,
              title: "Add Vitals",
              desc: "Record your blood pressure, sugar, and weight.",
              color: "emerald",
            },
            {
              to: "/timeline",
              icon: Calendar,
              title: "View Timeline",
              desc: "See your entire health journey.",
              color: "amber",
            },
          ].map(({ to, icon: Icon, title, desc, color }) => (
            <Link
              key={title}
              to={to}
              className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-${color}-400 hover:scale-[1.02] transition-all backdrop-blur-md shadow-lg`}
            >
              <div className={`bg-${color}-600/20 p-3 rounded-xl w-fit mb-4`}>
                <Icon className={`w-8 h-8 text-${color}-400`} />
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-gray-400 mt-1">{desc}</p>
            </Link>
          ))}
        </section>

        {/* Stats */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-sky-500 to-blue-600 p-6 rounded-2xl shadow-lg">
            <FileText className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-4xl font-bold">{reports.length}</div>
            <div className="text-sky-100">Total Reports</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl shadow-lg">
            <Activity className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-4xl font-bold">{vitals.length}</div>
            <div className="text-emerald-100">Vital Records</div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-2xl shadow-lg">
            <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
            <div className="text-4xl font-bold">{reports.length + vitals.length}</div>
            <div className="text-amber-100">Total Entries</div>
          </div>
        </section>

        {/* Recent Reports */}
        <section className="bg-white/5 rounded-2xl p-6 shadow-lg backdrop-blur-md border border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-100">Recent Reports</h2>
            <Link to="/timeline" className="text-sky-400 hover:underline">
              View All →
            </Link>
          </div>
          {reportsLoading ? (
            <p className="text-gray-500 text-center py-8">Loading...</p>
          ) : reports.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No reports yet. Upload your first report!
            </p>
          ) : (
            <div className="space-y-3">
              {reports.slice(0, 5).map((report) => (
                <Link
                  key={report._id}
                  to={`/report/${report._id}`}
                  className="flex justify-between items-center p-4 rounded-lg hover:bg-white/10 transition border border-white/10"
                >
                  <div>
                    <div className="font-medium">{report.title}</div>
                    <div className="text-sm text-gray-400">
                      {report.reportType}
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    {formatDate(report.reportDate)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Recent Vitals */}
        <section className="bg-white/5 rounded-2xl p-6 shadow-lg backdrop-blur-md border border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-100">Recent Vitals</h2>
            <Link to="/timeline" className="text-emerald-400 hover:underline">
              View All →
            </Link>
          </div>
          {vitalsLoading ? (
            <p className="text-gray-500 text-center py-8">Loading...</p>
          ) : vitals.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No vitals yet. Add your first entry!
            </p>
          ) : (
            <div className="space-y-3">
              {vitals.slice(0, 5).map((vital) => (
                <div
                  key={vital._id}
                  className="flex justify-between items-center p-4 rounded-lg border border-white/10 hover:bg-white/10 transition"
                >
                  <div>
                    <div className="font-medium text-gray-100">
                      {vital.bloodPressure &&
                        `BP: ${vital.bloodPressure.systolic}/${vital.bloodPressure.diastolic}`}
                      {vital.bloodSugar && ` | Sugar: ${vital.bloodSugar.value}`}
                      {vital.weight && ` | Weight: ${vital.weight.value}kg`}
                    </div>
                    <div className="text-sm text-gray-400">
                      {vital.notes || "No notes"}
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    {formatDate(vital.recordDate)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
