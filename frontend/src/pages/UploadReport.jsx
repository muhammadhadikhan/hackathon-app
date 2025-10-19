import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { uploadReport } from "../store/slices/reportSlice";
import toast from "react-hot-toast";
import { Upload, FileText, ArrowLeft, Loader } from "lucide-react";

const UploadReport = () => {
  const [formData, setFormData] = useState({
    title: "",
    reportType: "blood-test",
    reportDate: "",
    notes: "",
    file: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const reportTypes = [
    { value: "blood-test", label: "Blood Test" },
    { value: "urine-test", label: "Urine Test" },
    { value: "x-ray", label: "X-Ray" },
    { value: "ultrasound", label: "Ultrasound" },
    { value: "ct-scan", label: "CT Scan" },
    { value: "mri", label: "MRI" },
    { value: "ecg", label: "ECG" },
    { value: "prescription", label: "Prescription" },
    { value: "doctor-notes", label: "Doctor Notes" },
    { value: "other", label: "Other" },
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }
      setFormData({ ...formData, file });

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.file) {
      toast.error("Please select a file");
      return;
    }

    const data = new FormData();
    data.append("file", formData.file);
    data.append("title", formData.title);
    data.append("reportType", formData.reportType);
    data.append("reportDate", formData.reportDate);
    data.append("notes", formData.notes);

    setLoading(true);
    try {
      await dispatch(uploadReport(data)).unwrap();
      toast.success("Report uploaded! AI is analyzing...");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-sky-400 mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-xl p-8 border border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-sky-600/20 p-3 rounded-lg">
              <Upload className="w-8 h-8 text-sky-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Upload Medical Report
              </h1>
              <p className="text-gray-400">
                Apni lab report ya prescription upload karein
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Report Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none text-white"
                placeholder="e.g., Monthly Blood Test"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Report Type *
              </label>
              <select
                value={formData.reportType}
                onChange={(e) =>
                  setFormData({ ...formData, reportType: e.target.value })
                }
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none text-white"
              >
                {reportTypes.map((type) => (
                  <option
                    key={type.value}
                    value={type.value}
                    className="bg-gray-900"
                  >
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Report Date *
              </label>
              <input
                type="date"
                value={formData.reportDate}
                onChange={(e) =>
                  setFormData({ ...formData, reportDate: e.target.value })
                }
                required
                max={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Upload File (PDF or Image) *
              </label>
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-sky-500 transition">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                  id="fileInput"
                />
                <label
                  htmlFor="fileInput"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload className="w-12 h-12 text-gray-500 mb-4" />
                  <span className="text-gray-300 font-medium mb-2">
                    Click to upload file
                  </span>
                  <span className="text-gray-500 text-sm">
                    PDF, JPG, PNG (Max 10MB)
                  </span>
                </label>
              </div>

              {formData.file && (
                <div className="mt-4 p-4 bg-sky-900/30 border border-sky-700 rounded-lg">
                  <p className="text-sky-300 font-medium flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    {formData.file.name}
                  </p>
                </div>
              )}

              {preview && (
                <div className="mt-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-64 mx-auto rounded-lg border border-gray-700"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none text-white resize-none"
                placeholder="Any additional notes..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-lg font-semibold text-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  Uploading & Analyzing...
                </>
              ) : (
                <>
                  <Upload className="w-6 h-6" />
                  Upload Report
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-amber-900/30 border border-amber-700 rounded-lg">
            <p className="text-amber-300 text-sm">
              <strong>Note:</strong> AI will analyze your report and provide a
              summary in English and Roman Urdu. This may take a few moments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
