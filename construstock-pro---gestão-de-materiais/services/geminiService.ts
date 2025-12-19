import { GoogleGenAI } from "@google/genai";
import { Material, InventoryItem, Movement } from "../types";

// Fix: Use process.env.API_KEY directly for initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStockInsights = async (materials: Material[], inventory: InventoryItem[], recentMovements: Movement[]) => {
  try {
    const prompt = `
      Com base nos dados de estoque abaixo de uma empresa de construção civil, forneça 3 recomendações estratégicas curtas para otimização de custos e logística.
      
      Materiais: ${JSON.stringify(materials.slice(0, 10))}
      Estoque Atual: ${JSON.stringify(inventory.slice(0, 10))}
      Últimas Movimentações: ${JSON.stringify(recentMovements.slice(0, 5))}
      
      Retorne apenas as 3 recomendações em formato de lista Markdown.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    // Fix: Access response.text property directly as per guidelines
    return response.text || "Não foi possível gerar insights no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro ao processar insights de IA.";
  }
};
