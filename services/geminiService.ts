import { GoogleGenAI } from "@google/genai";
import { TeaCategory } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateTeaDescription = async (name: string, category: TeaCategory, origin: string): Promise<string> => {
  if (!API_KEY) {
    console.warn("No API Key found for Gemini");
    return "API Key missing. Please provide a description manually.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const prompt = `
      You are a professional tea sommelier. 
      Please write a short, appealing, and professional tasting note (around 30-50 words) for a tea with the following details:
      Name: ${name}
      Category: ${category}
      Origin: ${origin}
      
      Language: Traditional Chinese (Taiwan).
      Tone: Elegant, sensory-focused, inviting for exchange.
      Do not include intro/outro text, just the description.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "無法產生描述，請稍後再試。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 服務暫時無法使用。";
  }
};