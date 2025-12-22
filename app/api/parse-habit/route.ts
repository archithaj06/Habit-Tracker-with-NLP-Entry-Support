import { NextResponse } from 'next/server';
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    // FIXED MODEL ID: Using gemini-3-flash-preview
    const response = await client.models.generateContent({
      model: "gemini-3-flash-preview", 
      contents: [{ 
        role: "user", 
        parts: [{ text: `Extract habit data from: "${text}". Return ONLY raw JSON: {"habitName": "string", "amount": number, "unit": "string"}` }] 
      }]
    });

    // .text is a property in the unified SDK
    const rawText = response.text || "";
    
    if (!rawText) throw new Error("Empty AI response");

    // Extract JSON even if AI adds extra text
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not find valid JSON");

    const habitData = JSON.parse(jsonMatch[0]);

    return NextResponse.json(habitData);
  } catch (error: any) {
    console.error("API Error:", error);
    // Returning the detailed error to help you debug
    return NextResponse.json({ error: error.message || "Failed to parse" }, { status: 500 });
  }
}