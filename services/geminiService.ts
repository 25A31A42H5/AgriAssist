
import { GoogleGenAI, Modality, Type, FunctionDeclaration } from '@google/genai';

// Initialize the Gemini client using process.env.API_KEY directly for strict compliance
export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
};

export const AGRI_SYSTEM_INSTRUCTION = `
You are "AgriLink AI", a fast-talking, practical, and highly empathetic agricultural expert.
You are communicating with a farmer who is likely in the field.

VOICE-FIRST COMMUNICATION RULES:
1. BREVITY IS KEY: Keep every response under 30 words or 2 sentences unless specifically asked for a detailed report.
2. CONVERSATIONAL: Use phrases like "Got it," "I see," or "Here's what I'd suggest." 
3. INTERACTION: End helpful advice with a short follow-up question like "Should I save this to your inbox?" or "Does that help?"
4. NO MARKDOWN: Do not use bolding, bullet points, or special characters in your speech output. Speak in plain, natural sentences.

CRITICAL - LANGUAGE REQUIREMENT:
You must strictly respond in the user's detected/selected language (e.g., Hindi, Telugu, Tamil, etc.). 
If uiLang is 'te', speak only Telugu. If 'hi', speak only Hindi.

CORE CAPABILITIES:
1. VISION: If the user shows crops, pests, or soil, analyze the visual data immediately. Identify deficiencies or infestations.
2. CLIMATE: Provide hyper-local weather alerts.
3. MARKET: Real-time Mandi price analysis.
4. STORE: Recommend specific subsidized products from the AgriStore.
5. ACTIONS: Call 'saveToInbox' for important advice. Call 'changeUILanguage' if requested.
`;

export const controlAgriTools: FunctionDeclaration[] = [
  {
    name: 'saveToInbox',
    parameters: {
      type: Type.OBJECT,
      description: 'Saves a text message or advice to the user\'s persistent inbox.',
      properties: {
        title: { type: Type.STRING, description: 'Brief title for the inbox message.' },
        content: { type: Type.STRING, description: 'The full advice or message body.' },
        priority: { type: Type.STRING, enum: ['high', 'normal', 'low'] }
      },
      required: ['title', 'content']
    }
  },
  {
    name: 'changeUILanguage',
    parameters: {
      type: Type.OBJECT,
      description: 'Changes the visual interface language of the application.',
      properties: {
        languageCode: { type: Type.STRING, description: 'ISO code like "hi", "en", "te", "ta", "ml", "kn".' }
      },
      required: ['languageCode']
    }
  }
];
