import { GoogleGenAI, Type } from "@google/genai";
import { AnimalData } from "../types";

// Helper to remove the data:image/...;base64, prefix if present
const cleanBase64 = (base64: string) => {
  return base64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
};

export const identifyAnimal = async (
  base64Image: string,
): Promise<AnimalData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // TODO: Add client-side key validation and fallback for missing/invalid API keys.

  const prompt =
    "Identify the animal in this image. Provide the species name, scientific name, common names, habitat, geographic location, distinguishing features (visual traits), a short description, a fun fact, and an estimated danger level to humans.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: cleanBase64(base64Image),
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          species: {
            type: Type.STRING,
            description: "The most likely species name",
          },
          scientificName: {
            type: Type.STRING,
            description: "The scientific (Latin) name",
          },
          commonNames: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of common names",
          },
          habitat: {
            type: Type.STRING,
            description: "Typical natural habitat",
          },
          location: {
            type: Type.STRING,
            description: "Geographic regions where found",
          },
          features: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 3-5 visual distinguishing features",
          },
          description: {
            type: Type.STRING,
            description: "A brief 2 sentence description",
          },
          funFact: {
            type: Type.STRING,
            description: "An interesting fact about the animal",
          },
          dangerLevel: {
            type: Type.STRING,
            enum: ["Safe", "Caution", "Dangerous", "Unknown"],
            description: "General safety level for humans",
          },
        },
        required: [
          "species",
          "scientificName",
          "habitat",
          "features",
          "dangerLevel",
        ],
      },
    },
  });

  if (!response.text) {
    // TODO: Add structured error logging for API responses with missing or invalid text.
    throw new Error("No analysis data returned.");
  }

  return JSON.parse(response.text) as AnimalData;
};

export const generateCuteAvatar = async (
  animalSpecies: string,
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `A cute, high-quality, 3D stylized 'chibi' style sticker avatar of a ${animalSpecies}. Minimalist design, isolated on a dark purple gradient background to match a dark UI theme. Cute, expressive eyes.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      // Using generateContent for nano banana series as per guidelines
    },
  });

  // Extract image from response parts
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated.");
};
