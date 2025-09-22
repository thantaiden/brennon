import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    signal: {
      type: Type.STRING,
      description: "The trading signal: 'BUY' (Long) or 'SELL' (Short).",
      enum: ['BUY', 'SELL']
    },
    reasoning: {
      type: Type.STRING,
      description: "A brief, concise explanation for the signal (e.g., 'Bullish divergence on RSI', 'Breaking key resistance'). Maximum 1-2 sentences."
    },
    leverage: {
      type: Type.OBJECT,
      properties: {
        recommendation: {
          type: Type.STRING,
          description: "The recommended leverage multiplier as a string ('10', '50', or '125').",
          enum: ['10', '50', '125']
        },
        justification: {
          type: Type.STRING,
          description: "A brief reason for the chosen leverage, related to risk and confidence level."
        }
      },
      required: ['recommendation', 'justification']
    },
    exitStrategy: {
      type: Type.OBJECT,
      properties: {
        timeframe: {
          type: Type.INTEGER,
          description: "The recommended time in minutes to hold the position before re-evaluating or closing."
        },
        justification: {
          type: Type.STRING,
          description: "A brief reason for the recommended exit timeframe."
        }
      },
      required: ['timeframe', 'justification']
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "A confidence score for this signal from 0.0 to 1.0 (e.g., 0.85)."
    }
  },
  required: ['signal', 'reasoning', 'leverage', 'exitStrategy', 'confidenceScore']
};


export async function getTradingAnalysis(pair: string, timeframe: string): Promise<AnalysisResult> {
  const prompt = `
    Act as an expert cryptocurrency futures trading analyst specializing in short-term scalping and intra-day trading on the Binance platform.
    
    You are analyzing a hypothetical but realistic chart for the ${pair} pair on the ${timeframe} timeframe.
    
    Based on your internal knowledge of common technical analysis patterns (like RSI, MACD, Bollinger Bands, support/resistance, and candlestick patterns), provide a single, actionable trading recommendation.
    
    Your analysis should be decisive. Choose one clear signal.
    
    Generate a response in the structured JSON format defined by the schema. Do not include any introductory text, markdown, or any content outside of the JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.8, // Add some creativity to the analysis
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText) as AnalysisResult;
    
    // Basic validation to ensure the parsed object matches the expected structure
    if (!parsedResult.signal || !parsedResult.leverage || !parsedResult.exitStrategy) {
        throw new Error("Received malformed JSON data from AI.");
    }

    return parsedResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI. The model may be unavailable or the request was malformed.");
  }
}