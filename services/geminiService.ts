
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  /**
   * Generates a creative and heartwarming bio for a pet based on basic details.
   */
  generatePetBio: async (petDetails: { name: string; type: string; breed: string; gender: string; color: string }) => {
    try {
      const prompt = `Write a short, engaging, and heartwarming 2-3 sentence biography for a ${petDetails.gender} ${petDetails.breed} ${petDetails.type} named ${petDetails.name}. Its color is ${petDetails.color}. Focus on its personality and why someone should adopt it.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      return response.text || "A lovely pet waiting for a forever home.";
    } catch (error) {
      console.error("Error generating bio:", error);
      return "A wonderful companion looking for a loving family.";
    }
  },

  /**
   * Helps users find the perfect pet based on a natural language query.
   */
  aiPetSearch: async (query: string, availablePets: any[]) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Given the following list of pets: ${JSON.stringify(availablePets)}. 
                   Find the best matches for the user's request: "${query}". 
                   Return only a list of IDs for the matching pets.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchedIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["matchedIds"]
          }
        }
      });

      const result = JSON.parse(response.text || '{"matchedIds": []}');
      return result.matchedIds as string[];
    } catch (error) {
      console.error("AI Search failed:", error);
      return availablePets.map(p => p.id);
    }
  }
};
