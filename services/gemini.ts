
import { GoogleGenAI, Type } from "@google/genai";
import { SiteAnalysis } from "../types";

export const analyzeWebsite = async (url: string): Promise<SiteAnalysis> => {
  // Always use a named parameter and process.env.API_KEY directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analiza exhaustivamente el sitio web: ${url}. 
  Busca información real mediante Google Search sobre su reputación, tecnologías y rendimiento.
  Genera un objeto JSON preciso con:
  - Título y descripción reales.
  - Puntajes (0-100) para Rendimiento, SEO, Accesibilidad, UX y Seguridad.
  - Lista de tecnologías (ej: React, Cloudflare, Tailwind).
  - Resumen ejecutivo de 3 frases.
  - Paleta de colores HEX predominante.
  - 3 competidores principales del sector.
  - Sugerencias de optimización técnica.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          scores: {
            type: Type.OBJECT,
            properties: {
              performance: { type: Type.NUMBER },
              seo: { type: Type.NUMBER },
              accessibility: { type: Type.NUMBER },
              ux: { type: Type.NUMBER },
              security: { type: Type.NUMBER }
            },
            required: ["performance", "seo", "accessibility", "ux", "security"]
          },
          techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
          keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING },
          colors: { type: Type.ARRAY, items: { type: Type.STRING } },
          competitors: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        // Ensure all mandatory fields are included in the schema requirement
        required: ["title", "description", "scores", "techStack", "summary", "colors", "competitors", "suggestions"]
      }
    }
  });

  // Extract text safely using the .text property
  const rawText = response.text || "{}";
  
  // Parse JSON while being mindful that Search Grounding might occasionally prepend text
  let analysisData;
  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    analysisData = JSON.parse(jsonMatch ? jsonMatch[0] : rawText);
  } catch (e) {
    console.error("Failed to parse analysis data", e);
    throw new Error("Invalid response format from AI");
  }
  
  // Mandatory: Extract URLs from groundingChunks when using Google Search
  const groundingSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => ({
    title: chunk.web?.title || 'Fuente externa',
    uri: chunk.web?.uri || ''
  })).filter(s => s.uri) || [];

  return {
    ...analysisData,
    groundingSources
  };
};
