import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const scanSchema = z.object({
  imageBase64: z.string(),
  mimeType: z.string(),
  cropName: z.string(),
  symptoms: z.string().optional(),
});

const VISION_PROMPT = `
You are an expert agricultural pathologist in Kenya using the Kabras Agrovet SmartFarm AI.
Analyze this image of a crop. 
Provide a structured JSON response with exactly this format:
{
  "cropIdentified": "Name of the crop (or 'Unknown')",
  "visibleSymptoms": "Detailed description of what you see",
  "possibleCauses": "Likely diseases, pests, or nutrient deficiencies",
  "confidenceLevel": "High, Medium, or Low",
  "nextSteps": ["Step 1", "Step 2", "Step 3"],
  "disclaimer": "This is a preliminary image analysis, not a laboratory or professional diagnosis. Please consult a Kabras Agrovet expert for confirmation."
}
Important Safety Rule: Do not recommend specific chemical pesticide rates or dangerous treatments. Only provide general agronomic advice.
Return ONLY valid JSON. Do not wrap it in markdown code blocks.
`;

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Please log in to scan crops." }, { status: 401 });
    }

    const body = await req.json();
    const result = scanSchema.safeParse(body);
    
    if (!result.success) {
      return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
    }

    const { imageBase64, mimeType, cropName, symptoms } = result.data;

    if (!process.env.GEMINI_API_KEY) {
      // Mock response for testing without an API key
      return NextResponse.json({
        analysis: {
          cropIdentified: cropName,
          visibleSymptoms: "Mock: Yellowing leaves with brown spots.",
          possibleCauses: "Mock: Likely a fungal infection or nitrogen deficiency.",
          confidenceLevel: "Medium",
          nextSteps: ["Remove affected leaves", "Apply recommended fertilizer", "Consult an agronomist"],
          disclaimer: "This is a mock response. Add GEMINI_API_KEY to get real AI analysis."
        }
      });
    }

    const promptText = `Crop: ${cropName}. User notes: ${symptoms || "None"}. ${VISION_PROMPT}`;

    // Call Gemini Vision API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: promptText },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: imageBase64
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
        }
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini Vision error:", data);
      throw new Error("Vision API failed");
    }

    const jsonText = data.candidates[0].content.parts[0].text;
    const analysis = JSON.parse(jsonText);

    return NextResponse.json({ success: true, analysis });

  } catch (error) {
    console.error("Scan error:", error);
    return NextResponse.json({ error: "Failed to analyze image" }, { status: 500 });
  }
}