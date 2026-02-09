import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export const getGeminiResponse = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

  //  console.log("RAW RESPONSE:", response);
    return response.text;
  } catch (error) {
    //console.error("Gemini Error:", error);
    return "Something went wrong";
  }
};
