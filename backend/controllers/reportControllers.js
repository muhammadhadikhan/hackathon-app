import cloudinary from "../config/cloudinary.js";
import fs from "fs";
import Report from "../models/Report.js";
import { analyzeFileUrlWithGemini } from "../utils/geminiService.js";

export const uploadReport = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const result = await cloudinary.uploader.upload(file.path, {
      resource_type: "auto",
      folder: "healthmate/reports"
    });

    try { fs.unlinkSync(file.path); } catch (e) { /* ignore */ }

    const aiResult = await analyzeFileUrlWithGemini(result.secure_url);

    const newReport = await Report.create({
      user: req.user.id,
      fileUrl: result.secure_url,
      fileName: file.originalname,
      fileType: file.mimetype,
      summary: aiResult
    });

    res.status(201).json({ message: "Uploaded & analyzed", report: newReport });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Upload failed", error: err?.message || err });
  }
};

export const getUserReports = async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch reports" });
  }
};

export const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: "Not found" });
    res.json(report);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch report" });
  }
};
