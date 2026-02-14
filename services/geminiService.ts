import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentResult, AIAnalysisResponse } from "../types";

export const generateAIAnalysis = async (result: AssessmentResult): Promise<AIAnalysisResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are a world-class Neuroscientist and Cognitive Psychologist.
    Analyze the following Prefrontal Cortex (PFC) assessment results for a user.
    The scores are out of 100.

    Results:
    ${JSON.stringify(result.dimensionResults, null, 2)}

    Please provide the response in Simplified Chinese (简体中文).
    
    Provide a structured analysis in JSON format including:
    1. A summary of their cognitive profile (approx 100 Chinese characters).
    2. Top 3 strengths.
    3. Top 3 areas for improvement (weaknesses).
    4. 3 specific, scientific, and actionable training exercises to improve their lowest areas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["summary", "strengths", "weaknesses", "recommendations"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(text) as AIAnalysisResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};