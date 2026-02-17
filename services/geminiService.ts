
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIRecommendations = async (query: string, availableProducts: Product[]) => {
  const model = 'gemini-3-flash-preview';
  
  const productContext = availableProducts.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    price: p.price
  }));

  const response = await ai.models.generateContent({
    model,
    contents: `User is looking for: "${query}". 
    Below is our product catalog: ${JSON.stringify(productContext)}.
    
    Recommend the top 3 most relevant products. 
    Explain briefly why each fits the user's query.
    Return the response as a valid JSON object with a 'message' field and a 'recommendedIds' array of strings.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          message: {
            type: Type.STRING,
            description: "An encouraging response from the AI assistant."
          },
          recommendedIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "IDs of recommended products."
          }
        },
        required: ["message", "recommendedIds"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return { message: "I couldn't find exactly what you're looking for, but here are some popular items!", recommendedIds: [] };
  }
};

export const chatWithAssistant = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
    const model = 'gemini-3-flash-preview';
    const response = await ai.models.generateContent({
        model,
        contents: [...history, { role: 'user', parts: [{ text: message }] }],
        config: {
            systemInstruction: "You are Lumina, a friendly and expert personal shopping assistant for 'Lumina AI Shop'. Your goal is to help users find the perfect products based on their preferences, style, and needs. Be concise, stylish, and helpful."
        }
    });
    return response.text;
};
