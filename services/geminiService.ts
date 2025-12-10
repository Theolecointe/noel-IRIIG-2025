import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChristmasWish = async (
  recipientName: string,
  relationship: string,
  tone: string
): Promise<string> => {
  if (!apiKey) {
    return "Joyeux Noël ! Que cette boule t'apporte joie et chocolat.";
  }

  try {
    const prompt = `
      Rédige un petit mot de Noël (max 25 mots) pour une boule de Noël cadeau.
      Destinataire : ${recipientName}
      Relation : ${relationship}
      Ton : ${tone} (ex: poétique, drôle, chaleureux).
      Le message doit être en français, féerique et mentionner subtilement la douceur du chocolat.
      Ne mets pas de guillemets.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "Meilleurs vœux pour un Noël étincelant de douceur.";
  } catch (error) {
    console.error("Error generating wish:", error);
    return "Que la magie de Noël illumine ton cœur et tes papilles !";
  }
};