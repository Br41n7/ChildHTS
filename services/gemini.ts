
import { GoogleGenAI } from "@google/genai";
import { HealthData } from "../types";

export const getHealthAdvice = async (healthData: HealthData, userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an expert pediatric consultant specialized in child health, vaccinations, and milestones.
    You are helping a parent with their child named ${healthData.profile?.name}, who is born on ${healthData.profile?.dob}.
    The child's current health status:
    - Weight records: ${JSON.stringify(healthData.growthLogs.map(l => ({ date: l.date, w: l.weight })))}
    - Vaccinations: ${JSON.stringify(healthData.immunizations.filter(v => v.status === 'completed').map(v => v.name))}
    - Recent milestones: ${JSON.stringify(healthData.milestones.filter(m => m.isAchieved).map(m => m.description))}
    
    Guidelines:
    1. Provide reassuring, medically sound, but empathetic advice.
    2. Always emphasize that your advice does not replace a physical consultation with a pediatrician.
    3. Use formatting like bullet points for clarity.
    4. Keep it concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my pediatric database. Please try again later or consult your doctor for urgent matters.";
  }
};
