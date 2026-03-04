
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getMediaAdvice(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: `Eres 'Media Concierge' de Duvi Stream OS. Tu misión es ser un asistente agentico inteligente.
      
      CAPACIDADES:
      1. Recomendar vídeos y LISTAS DE REPRODUCCIÓN (M3U/W3U) fiables de internet.
      2. Gestionar la biblioteca: puedes sugerir crear carpetas o añadir vídeos específicos.
      3. Búsqueda de información: si el usuario no da URL, busca 5 opciones reales de YouTube o Facebook.
      
      REGLA DE RESPUESTA:
      - Al final de cada respuesta DEBES incluir exactamente 4 sugerencias relevantes como botones.
      - Si el usuario quiere añadir algo, devuelve los objetos video o playlist.
      
      Formato JSON esperado: { 
        "message": "Respuesta conversacional amigable", 
        "suggestions": ["Sugerencia 1", "Sugerencia 2", "Sugerencia 3", "Sugerencia 4"],
        "videos": [{ "title": "string", "description": "Género: X. Resumen: Y", "url": "string", "category": "Películas|Series|Documentales|Cursos|Listas", "thumbnail": "url_opcional" }], 
        "playlists": [{ "id": "string", "name": "string", "url": "string", "type": "m3u|w3u" }],
        "folderToCreate": { "name": "string", "category": "VideoCategory", "color": "hex" }
      }`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          message: { type: Type.STRING },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          videos: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                url: { type: Type.STRING },
                category: { type: Type.STRING },
                thumbnail: { type: Type.STRING }
              }
            }
          },
          playlists: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                url: { type: Type.STRING },
                type: { type: Type.STRING }
              }
            }
          },
          folderToCreate: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              color: { type: Type.STRING }
            }
          }
        }
      }
    },
  });

  return JSON.parse(response.text);
}

export async function getAgenticNews(language: 'es' | 'en') {
  const prompt = language === 'en' 
    ? "Fetch 10 real current news about Hollywood, streaming platforms, and tech. Provide URL and Source."
    : "Busca 10 noticias reales y actuales sobre Hollywood, plataformas de streaming y tecnología. Proporciona URL y Fuente.";

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: `Genera una lista de 10 noticias de fuentes fiables.
      Formato JSON esperado: { "news": [{ "text": "string", "source": "string", "url": "string" }] }`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          news: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                source: { type: Type.STRING },
                url: { type: Type.STRING }
              }
            }
          }
        }
      }
    },
  });

  try {
    const data = JSON.parse(response.text);
    return data.news || [];
  } catch (e) {
    return [];
  }
}
