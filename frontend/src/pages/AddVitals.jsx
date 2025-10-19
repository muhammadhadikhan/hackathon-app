import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addVitals } from "../store/slices/vitalsSlice";
import toast from "react-hot-toast";
import { Activity, ArrowLeft, Loader, AlertCircle } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

const vitalsValidationSchema = Yup.object({
  recordDate: Yup.date()
    .required("Date is required")
    .max(new Date(), "Date cannot be in the future"),
});

const AddVitals = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      recordDate: new Date().toISOString().split("T")[0],
      bpSystolic: "",
      bpDiastolic: "",
      bloodSugar: "",
      bloodSugarType: "fasting",
      weight: "",
      height: "",
      heartRate: "",
      temperature: "",
      oxygenLevel: "",
      notes: "",
    },
    validationSchema: vitalsValidationSchema,
    onSubmit: async (values) => {
      const vitalsData = { ...values };
      setLoading(true);
      try {
        await dispatch(addVitals(vitalsData)).unwrap();
        toast.success("✅ Vitals added successfully!");
        navigate("/dashboard");
      } catch (error) {
        toast.error(error || "❌ Failed to add vitals");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="bg-[#1e293b] rounded-2xl shadow-xl p-8 border border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-emerald-500/20 p-3 rounded-lg">
              <Activity className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Add Manual Vitals</h1>
              <p className="text-gray-400">Apne health vitals manually add karein</p>
            </div>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Record Date *
              </label>
              <input
                type="date"
                name="recordDate"
                value={formik.values.recordDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`w-full px-4 py-3 rounded-lg bg-[#0f172a] border ${
                  formik.touched.recordDate && formik.errors.recordDate
                    ? "border-red-500"
                    : "border-gray-600"
                } focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none text-gray-100`}
              />
              {formik.touched.recordDate && formik.errors.recordDate && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {formik.errors.recordDate}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Blood Pressure (Systolic)
                </label>
                <input
                  type="number"
                  name="bpSystolic"
                  value={formik.values.bpSystolic}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="120"
                  className="w-full px-4 py-3 bg-[#0f172a] border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Blood Pressure (Diastolic)
                </label>
                <input
                  type="number"
                  name="bpDiastolic"
                  value={formik.values.bpDiastolic}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="80"
                  className="w-full px-4 py-3 bg-[#0f172a] border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !formik.isValid}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white py-4 rounded-lg font-semibold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Saving Vitals...</span>
                </>
              ) : (
                <>
                  <Activity className="w-6 h-6" />
                  <span>Save Vitals</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVitals;
