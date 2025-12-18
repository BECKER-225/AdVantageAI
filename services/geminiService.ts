
import { GoogleGenAI, Type } from "@google/genai";
import { BusinessSector, VisualStyle, EditorElement } from "../types";

// Toujours créer une nouvelle instance pour récupérer la clé API la plus récente (notamment après openSelectKey)
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const NO_TEXT_SUFFIX = "no text, no logo, no icons, no watermark, no typography, clean background, advertising background only, high quality photography, sharp focus, 8k resolution";

export const geminiService = {
  async analyzePrompt(prompt: string, sector: BusinessSector, style: VisualStyle) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyse cette demande de poster publicitaire : "${prompt}".
        Secteur : ${sector}
        Style visuel : ${style}
        
        INSTRUCTIONS CRITIQUES :
        1. Le "optimizedPrompt" doit être en anglais, très descriptif et artistique.
        2. INTERDICTION de décrire du texte ou des logos.
        3. Ajoute toujours : "${NO_TEXT_SUFFIX}".
        
        Génère aussi un slogan percutant (FR), un texte publicitaire court et engageant (FR) et 5 hashtags pertinents.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimizedPrompt: { type: Type.STRING },
            slogan: { type: Type.STRING },
            marketingCopy: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["optimizedPrompt", "slogan", "marketingCopy", "hashtags"]
        }
      }
    });
    return JSON.parse(response.text);
  },

  async generatePosterImage(optimizedPrompt: string, format: string, highQuality: boolean = false) {
    const ai = getAI();
    // Sélection du modèle selon la qualité demandée
    const model = highQuality ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
    
    const imageConfig: any = { 
      aspectRatio: format as any 
    };

    // Configuration spécifique pour le modèle Pro
    if (model === 'gemini-3-pro-image-preview') {
      imageConfig.imageSize = "2K"; // Upgrade vers 2K pour le mode Pro
    }

    const finalPrompt = `Professional commercial advertising photography, studio lighting, ${optimizedPrompt}`;

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [{ text: finalPrompt }] },
      config: { 
        imageConfig,
        // Activation de Google Search uniquement pour le modèle Pro pour injecter des tendances visuelles actuelles
        tools: model === 'gemini-3-pro-image-preview' ? [{ google_search: {} }] : []
      }
    });

    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    if (part?.inlineData) return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    throw new Error("Échec de la génération d'image par l'IA.");
  }
};
