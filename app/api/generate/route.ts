import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt, genre, tone, length } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    let promptText = `Write a creative and engaging story based on the following prompt: ${prompt}`;

    if (genre) promptText += `\nGenre: ${genre}`;
    if (tone) promptText += `\nTone: ${tone}`;
    if (length) promptText += `\nLength: ${length}`;

    const result = await model.generateContent(promptText);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ story: text });
  } catch (error) {
    console.error("Error generating story:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate story" },
      { status: 500 }
    );
  }
}
