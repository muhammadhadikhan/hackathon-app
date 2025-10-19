import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`;

export const analyzeFileUrlWithGemini = async (fileUrl) => {
  try {
    const reqBody = {
      "contents": [
        {
          "parts": [
            { "text": `You are a friendly medical-report explainer. Read the report at this URL: ${fileUrl} and produce a JSON with keys: englishSummary, romanUrduSummary, highlights (array), doctorQuestions (array), dietTips (string). Keep it short.` }
          ]
        }
      ],
      "temperature": 0.0,
      "maxOutputTokens": 800
    };

    const resp = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reqBody)
    });
    const data = await resp.json();
    const candidate = data?.candidates?.[0]?.content?.parts?.find(p => typeof p.text === "string");
    const text = candidate?.text || JSON.stringify(data).slice(0, 2000);

    try {
      const parsed = JSON.parse(text);
      return parsed;
    } catch {
      return { raw: text, englishSummary: text };
    }
  } catch (err) {
    console.error("Gemini error:", err);
    return { error: "Gemini request failed" };
  }
};
