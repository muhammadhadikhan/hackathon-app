import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse"); // ✅ 
import Tesseract from "tesseract.js";
import Report from "../models/Report.js";

export const uploadReport = async (req, res) => {
  try {
    const report = await Report.create({
      user: req.user._id,
      fileUrl: req.file.path,
      fileType: req.file.mimetype.includes("pdf") ? "pdf" : "image",
      originalName: req.file.originalname,
    });
    processFile(report._id);
    res.json({ message: "File uploaded successfully", report });
  } catch (err) {
    res.status(500).json({ message: "Upload failed" });
  }
};

const processFile = async (reportId) => {
  const report = await Report.findById(reportId);
  const response = await fetch(report.fileUrl);
  const buffer = Buffer.from(await response.arrayBuffer());
  let text = "";

  if (report.fileType === "pdf") {
    const parsed = await pdf(buffer);
    text = parsed.text;
  } else {
    const { data: { text: ocrText } } = await Tesseract.recognize(buffer, "eng");
    text = ocrText;
  }

  const { summary, advice } = await getAISummary(text);

  report.extractedText = text;
  report.aiSummary = summary;
  report.aiAdvice = advice;
  report.processed = true;
  await report.save();
};

const getAISummary = async (text) => {
  const prompt = `Summarize the following medical report and give general health advice (no diagnosis):\n\n${text}`;
  const res = await axios.post("https://api.openai.com/v1/chat/completions", {
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 400
  }, {
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
  });
  return { summary: res.data.choices[0].message.content, advice: "Consult your doctor for further guidance." };
};

export const getReports = async (req, res) => {
  const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ reports });
};

export const getReportById = async (req, res) => {
  const report = await Report.findById(req.params.id);
  res.json({ report });
};
