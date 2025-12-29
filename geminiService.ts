
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BrandKit, EditorSettings, PostVariation } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface RefinementOptions {
  style?: 'persuasive' | 'educational' | 'conversational' | 'storytelling' | 'direct';
  cta?: 'sales' | 'engagement' | 'traffic' | 'leads';
  includeHashtags?: boolean;
}

export const generateVariation = async (
  topic: string, 
  settings: EditorSettings, 
  brand?: BrandKit,
  refinement?: RefinementOptions
): Promise<PostVariation> => {
  const brandContext = brand 
    ? `Brand: ${brand.name}. Identity: ${brand.description}. Base Tone: ${brand.tone}.` 
    : "";

  const stylePrompts = {
    persuasive: "Focus on conversion and sales. Use persuasive language and scarcity if applicable.",
    educational: "Explain benefits and teach the audience something valuable about the topic.",
    conversational: "Write in a friendly, approachable way and ask a clear question to the audience.",
    storytelling: "Tell a short, engaging story or narrative related to the topic.",
    direct: "Clear, objective, and straight to the point without fluff."
  };

  const ctaPrompts = {
    sales: "CTA: 'Compre agora', 'Reserve já', or 'Aproveite a oferta'.",
    engagement: "CTA: 'Comente abaixo', 'Marque um amigo', or 'Compartilhe se concorda'.",
    traffic: "CTA: 'Clique no link da bio', 'Saiba mais no site', or 'Link nos stories'.",
    leads: "CTA: 'Baixe o ebook gratuito', 'Inscreva-se na newsletter', or 'Participe do webinar'."
  };

  const captionStyle = refinement?.style ? stylePrompts[refinement.style] : `Tone: ${settings.tone}.`;
  const ctaStyle = refinement?.cta ? ctaPrompts[refinement.cta] : "";

  const prompt = `
    ${brandContext}
    Goal: ${settings.goal}. 
    Platform: ${settings.platform}. 
    Topic: ${topic}.
    
    Style Requirement: ${captionStyle}
    ${ctaStyle}

    Task: Write a high-converting social media caption in Portuguese (Brazil). 
    Include: Engaging hook, emojis, and a strategic CTA.
    
    Predictive Analytics Task:
    1. Score this content quality from 1 to 10 (be critical).
    2. Predict engagement (e.g. "+15% above average" or "~500 likes").

    Format the response as:
    CAPTION: [The caption text]
    HASHTAGS: [The hashtags]
    QUALITY_SCORE: [Number 1-10]
    ENGAGEMENT_FORECAST: [Short prediction string]
  `;

  // Use the correct model for text generation: gemini-3-flash-preview
  const textResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  const rawText = textResponse.text || "";
  const captionPart = rawText.split('HASHTAGS:')[0]?.replace('CAPTION:', '').trim() || "";
  const hashtagsPart = rawText.split('HASHTAGS:')[1]?.split('QUALITY_SCORE:')[0]?.trim() || "";
  const scorePart = parseInt(rawText.split('QUALITY_SCORE:')[1]?.split('ENGAGEMENT_FORECAST:')[0]?.trim() || "7");
  const forecastPart = rawText.split('ENGAGEMENT_FORECAST:')[1]?.trim() || "N/A";

  let imageData = undefined;
  if (!refinement) {
    const imagePrompt = `
      A professional ${settings.style} style social media graphic for ${settings.platform}.
      Topic: ${topic}.
      Visual Vibe: ${settings.style}, ${settings.tone}.
      Brand Primary Color: ${brand?.primaryColor || '#6C63FF'}.
      High resolution, studio quality, centered composition. No text if possible.
    `;

    // Use the correct model for high-quality image generation: gemini-2.5-flash-image
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: imagePrompt }],
      },
      config: {
        imageConfig: { 
          aspectRatio: settings.platform === 'story' ? "9:16" : "1:1" 
        },
      },
    });

    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageData = `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }

  return {
    caption: captionPart,
    hashtags: hashtagsPart,
    imageUrl: imageData,
    angle: refinement?.style || settings.goal,
    qualityScore: scorePart,
    predictedEngagement: forecastPart
  };
};
