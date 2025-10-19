import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import File from "../models/file.js";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeReport = async (req, res) => {
  try {
    const { fileUrl, fileName } = req.body;

    if (!fileUrl) {
      return res.status(400).json({ message: "File URL is required" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `
      You are HealthMate – an AI-powered health assistant.
      Read the medical report from this file link: ${fileUrl}
      Provide a bilingual summary (English + Roman Urdu).

      Include:
      1. Key findings (normal or abnormal)
      2. Explanation in simple English and Roman Urdu
      3. 3–5 questions to ask your doctor
      4. Suggested foods or precautions
      5. Add a disclaimer: "AI is for understanding only, not for medical advice."
    `;

    const result = await model.generateContent(prompt);
    const aiSummary = result.response.text();

    const fileData = await File.findOneAndUpdate(
      { fileUrl },
      { aiSummary },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "AI summary generated successfully",
      summary: aiSummary,
      file: fileData,
    });
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({
      success: false,
      message: "Error generating AI summary",
      error: error.message,
    });
  }
};
