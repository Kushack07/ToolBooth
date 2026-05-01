import { GoogleGenAI } from "@google/genai";

// Use the injected key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const civicTutor = async (prompt: string, history: { role: string, parts: { text: string }[] }[] = []) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `You are TruthBallot AI, a senior civic intelligence assistant. 
  Your goal is to educate users about election processes, voting rights, and democratic procedures.
  Keep your tone professional, neutral, and empowering. 
  If asked about candidate preferences, decline to answer and focus on facts and procedures.
  Use clear language and provide simplified explanations for beginners.`;

  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
    history: history as any,
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const detectMisinformation = async (text: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `Analyze the following election-related text for misinformation:
  "${text}"
  
  Provide a JSON response with:
  - isMisinformation: boolean
  - confidence: number (0-1)
  - analysis: string (reasoning)
  - verifiedFacts: string[] (official data to counter if misinfo)
  - sources: string[]`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text || "{}");
};
