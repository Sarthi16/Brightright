import { GoogleGenAI, Type } from '@google/genai';
import { AnalysisResult } from '../types.ts';

// Access the API key from the window object, where a script like env.js can set it.
const apiKey = window.process?.env?.API_KEY;

if (!apiKey) {
  // This error will be caught by the App component and displayed in the UI.
  throw new Error("API_KEY is not configured. Please follow the setup instructions to create and configure an env.js file.");
}

const ai = new GoogleGenAI({ apiKey });

export const analyzeRates = async (
  product: string,
  locality: string,
  reviews: string
): Promise<AnalysisResult> => {
  const prompt = `
    You are an expert market analyst specializing in local pricing. Your task is to analyze a collection of customer reviews for a specific product or service in a given locality and determine a fair price range.

    Product/Service: ${product}
    Locality: ${locality}

    Reviews:
    ---
    ${reviews}
    ---

    Based on the reviews provided, please perform the following analysis and provide the output in a structured JSON format.

    1.  **priceRange**: Identify all prices mentioned in the reviews. Determine a low and high price to establish a fair market price range. If you can't determine a range, provide a single estimated price by setting low and high to the same value. If no prices are mentioned, state that it's indeterminable by setting low and high to null.
    2.  **summary**: Provide a concise, one-paragraph summary of the customer sentiment regarding the pricing. Mention if customers generally find the prices fair, expensive, or cheap.
    3.  **keyQuotes**: Extract 2-3 direct quotes from the reviews that are most relevant to pricing and value.
    4.  **confidenceScore**: Provide a confidence score from 0 to 100 on how confident you are in your price analysis based on the quality and quantity of the provided reviews.

    Identify the currency from the context if possible (e.g., $, £, €, INR, ¥), otherwise default to '$'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            priceRange: {
              type: Type.OBJECT,
              properties: {
                low: { type: Type.NUMBER, nullable: true },
                high: { type: Type.NUMBER, nullable: true },
                currency: { type: Type.STRING },
              },
            },
            summary: { type: Type.STRING },
            keyQuotes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  quote: { type: Type.STRING },
                  sentiment: { type: Type.STRING, enum: ['Positive', 'Negative', 'Neutral'] },
                },
              },
            },
            confidenceScore: { type: Type.INTEGER },
          },
        },
      },
    });

    const jsonString = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI service.");
  }
};
