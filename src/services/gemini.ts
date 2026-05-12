import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateStudyNotes = async (topic: string) => {
  const prompt = `Generate comprehensive and easy-to-understand study notes for the topic: "${topic}". Include key concepts, bullet points, and a summary. If the topic is in Urdu, provide notes in Urdu. Otherwise, provide them in English but include a short Urdu summary at the end.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "No response from AI.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const explainCode = async (code: string, language: string) => {
  const prompt = `Explain the following ${language} code line by line and detect any logic errors or improvements:
  
  \`\`\`${language}
  ${code}
  \`\`\`
  
  Provide the output in a structured way with "Code Breakdown", "Potential Issues", and "Suggestions".`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "No response from AI.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const summarizePDFText = async (text: string) => {
  const prompt = `Summarize the following document content into a concise summary, key points, and 5 important questions one might ask about this content. Text:
  
  ${text.substring(0, 5000)}
  
  Format the output clearly.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "No response from AI.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const getAIResponse = async (input: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: input,
    });
    return response.text || "No response from AI.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I encountered an error.";
  }
};
