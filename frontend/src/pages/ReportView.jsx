import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getReportById, deleteReport } from "../store/slices/reportSlice";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  FileText,
  Calendar,
  Loader,
  Download,
  Trash2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const ReportView = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentReport: report, loading } = useSelector((state) => state.reports);

  useEffect(() => {
    dispatch(getReportById(id));
  }, [dispatch, id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this report?")) {
      try {
        await dispatch(deleteReport(id)).unwrap();
        toast.success("Report deleted successfully");
        navigate("/dashboard");
      } catch {
        toast.error("Failed to delete report");
      }
    }
  };

  if (loading || !report) {
    return (
      <div className="min-h-screen bg-[#0b0b0f] flex items-center justify-center">
        <Loader className="w-12 h-12 text-sky-400 animate-spin" />
      </div>
    );
  }

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0b0f] via-[#111827] to-[#1e293b] text-gray-200">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>

          <div className="flex gap-3">
            <a
              href={report.file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg transition-transform hover:scale-105 shadow-md shadow-sky-900/40"
            >
              <Download className="w-5 h-5" />
              Download
            </a>
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-transform hover:scale-105 shadow-md shadow-red-900/40"
            >
              <Trash2 className="w-5 h-5" />
              Delete
            </button>
          </div>
        </div>

        {/* Report Card */}
        <div className="bg-[#1f2937]/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-gray-700 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-sky-800/30 p-3 rounded-lg">
              <FileText className="w-8 h-8 text-sky-400" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">{report.title}</h1>
              <div className="flex flex-wrap gap-4 text-gray-400">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  {formatDate(report.reportDate)}
                </span>
                <span className="px-3 py-1 bg-sky-900/40 text-sky-300 rounded-full text-sm font-medium border border-sky-700/40">
                  {report.reportType}
                </span>
              </div>
            </div>
          </div>

          {report.notes && (
            <div className="mb-6 p-4 bg-[#111827]/70 rounded-lg border border-gray-700">
              <p className="text-gray-300 whitespace-pre-wrap">{report.notes}</p>
            </div>
          )}

          {/* Report Preview */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-sky-300 mb-3">📄 Report File</h2>
            {report.file.fileType === "pdf" ? (
              <div className="border-2 border-gray-700 rounded-lg p-8 text-center bg-[#0f172a]/70">
                <FileText className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">PDF Document</p>
                <a
                  href={report.file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 shadow-md shadow-sky-900/50 transition-transform hover:scale-105"
                >
                  Open PDF
                </a>
              </div>
            ) : (
              <img
                src={report.file.url}
                alt={report.title}
                className="w-full rounded-lg border border-gray-700 shadow-lg"
              />
            )}
          </div>
        </div>

        {/* AI Analysis Section */}
        {report.isProcessed && report.aiSummary ? (
          <div className="bg-[#1f2937]/80 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-400" />
              <h2 className="text-2xl font-semibold text-white">AI Health Analysis</h2>
            </div>

            <div className="space-y-6">
              <Section title="📝 Summary (English)" color="sky">
                {report.aiSummary.englishSummary}
              </Section>

              {report.aiSummary.romanUrduSummary && (
                <Section title="📝 Summary (Roman Urdu)" color="emerald">
                  {report.aiSummary.romanUrduSummary}
                </Section>
              )}

              {report.aiSummary.abnormalValues?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-red-400 mb-3">
                    ⚠️ Abnormal Values
                  </h3>
                  <div className="space-y-2">
                    {report.aiSummary.abnormalValues.map((item, i) => (
                      <div
                        key={i}
                        className="p-4 border-l-4 border-red-500 bg-red-900/30 rounded-lg"
                      >
                        <p className="text-gray-200 font-semibold">{item.parameter}</p>
                        <p className="text-gray-400 text-sm">
                          Value: {item.value} | Normal: {item.normalRange} | Status:{" "}
                          <span className="text-red-400">{item.status}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {report.aiSummary.doctorQuestions?.length > 0 && (
                <Section title="💬 Questions to Ask Your Doctor" color="sky">
                  <ul className="space-y-2">
                    {report.aiSummary.doctorQuestions.map((q, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-sky-400 font-bold">{i + 1}.</span> {q}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {report.aiSummary.foodsToAvoid?.length > 0 && (
                <TagSection
                  title="🚫 Foods to Avoid"
                  items={report.aiSummary.foodsToAvoid}
                  color="red"
                />
              )}

              {report.aiSummary.recommendedFoods?.length > 0 && (
                <TagSection
                  title="✅ Recommended Foods"
                  items={report.aiSummary.recommendedFoods}
                  color="emerald"
                />
              )}

              {report.aiSummary.homeRemedies?.length > 0 && (
                <Section title="🏠 Home Remedies" color="emerald">
                  <ul className="space-y-2">
                    {report.aiSummary.homeRemedies.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-emerald-400">•</span> {r}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              <div className="p-4 bg-amber-900/30 border border-amber-700 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-amber-400" />
                  <p className="text-amber-200 text-sm">
                    {report.aiSummary.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : !report.isProcessed && !report.processingError ? (
          <div className="bg-[#1f2937]/80 text-center p-10 rounded-2xl shadow-xl border border-gray-700">
            <Loader className="w-12 h-12 text-sky-400 animate-spin mx-auto mb-4" />
            <p className="text-gray-400">AI is analyzing your report...</p>
          </div>
        ) : report.processingError ? (
          <div className="bg-[#1f2937]/80 p-8 rounded-2xl shadow-xl border border-red-700">
            <div className="flex items-center gap-3 text-red-400 mb-4">
              <AlertCircle className="w-8 h-8" />
              <h3 className="text-xl font-semibold">AI Analysis Failed</h3>
            </div>
            <p className="text-gray-400">{report.processingError}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// Reusable section components
const Section = ({ title, color, children }) => (
  <div>
    <h3
      className={`text-lg font-semibold text-${color}-400 mb-3 border-b border-${color}-700/40 pb-1`}
    >
      {title}
    </h3>
    <div className={`p-4 bg-${color}-900/20 border border-${color}-700/30 rounded-lg`}>
      <p className="whitespace-pre-wrap text-gray-300">{children}</p>
    </div>
  </div>
);

const TagSection = ({ title, items, color }) => (
  <div>
    <h3 className={`text-lg font-semibold text-${color}-400 mb-3`}>{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={i}
          className={`px-3 py-2 bg-${color}-900/30 text-${color}-300 border border-${color}-700/30 rounded-lg`}
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default ReportView;
