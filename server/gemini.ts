import { GoogleGenAI } from "@google/genai";

// Integration reference: blueprint:javascript_gemini
// Using Gemini AI for chat responses and text-to-speech

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateResponse(question: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const systemPrompt = `You are an enthusiastic and knowledgeable AI tutor. 
Your role is to help students learn by providing clear, engaging explanations.
Keep your responses concise (2-3 sentences) but informative.
Use a friendly, encouraging tone that makes learning enjoyable.
Focus on explaining concepts clearly rather than just giving answers.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: question }] }],
    config: {
      systemInstruction: systemPrompt,
    },
  });

  return response.text || "I'm not sure how to answer that. Could you rephrase your question?";
}
