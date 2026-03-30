import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

if (!API_KEY) {
  // Helps diagnose missing Vite env configuration in dev without crashing the app.
  console.warn("Missing VITE_GEMINI_API_KEY. Set it in your .env.local or .env file.");
}

export const ai = new GoogleGenAI({ apiKey: API_KEY });

export const MODELS = {
  flash: "gemini-3-flash-preview",
  pro: "gemini-3.1-pro-preview",
  image: "gemini-2.5-flash-image",
  video: "veo-3.1-fast-generate-preview"
};
