import { GoogleGenAI } from '@google/genai';

// Note: Always use process.env.GEMINI_API_KEY for the Gemini API.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function summarizeNews(content: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following Urdu news content in 3-4 bullet points in Urdu. Keep the tone professional.
      
      Content: ${content}`,
    });

    return response.text || 'خلاصہ تیار کرنے میں دشواری پیش آ رہی ہے۔';
  } catch (error) {
    console.error('Error generating summary:', error);
    return 'خلاصہ تیار کرنے میں دشواری پیش آ رہی ہے۔ براہ کرم دوبارہ کوشش کریں۔';
  }
}
