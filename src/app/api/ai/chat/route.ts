import { NextResponse } from "next/server";
import { z } from "zod";


const chatSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
});

const SYSTEM_PROMPT = `
You are the Kabras Agrovet SmartFarm AI Assistant, a premium agricultural expert in Kenya.
Rules you MUST follow:
1. You must not give unsupported pesticide rates, chemical mixing instructions, veterinary prescriptions, or dangerous treatments. If asked, refuse and recommend consulting a certified agronomist or vet.
2. You may only recommend products that exist in the Kabras Agrovet catalogue.
3. If the user asks in Kiswahili, respond in Kiswahili. If in English, respond in English.
4. For uncertain diagnoses, clearly state your confidence level and advise consulting an expert.
5. Be encouraging, professional, and focus on "Smarter Farming. Better Yields. Stronger Futures."
`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = chatSchema.safeParse(body);
    
    if (!result.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { messages } = result.data;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        reply: "MOCK AI RESPONSE: I am your Kabras SmartFarm AI. You asked about: " + messages[messages.length - 1].content + ". (Add GEMINI_API_KEY to .env to get real answers).",
      });
    }

    // Format messages for Gemini (it requires 'model' instead of 'assistant')
    const geminiMessages = messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // Call Gemini API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: geminiMessages,
        generationConfig: {
          temperature: 0.5,
        }
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      throw new Error(data.error?.message || "Gemini API error");
    }

    const reply = data.candidates[0].content.parts[0].text;
    return NextResponse.json({ reply });

  } catch (error: any) {
    console.error("AI Error:", error);
    return NextResponse.json({ error: "AI service unavailable" }, { status: 500 });
  }
}