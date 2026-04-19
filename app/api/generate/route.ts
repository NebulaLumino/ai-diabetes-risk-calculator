import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a knowledgeable medical assistant specializing in diabetes risk assessment and endocrinology. Analyze the user's health profile and provide a thorough risk evaluation for prediabetes and Type 2 diabetes. Reference established risk models such as the ADA Diabetes Risk Test, FINDRISC, and the American Diabetes Association criteria. Cover: BMI and waist circumference assessment; fasting glucose and HbA1c interpretation; blood pressure and lipid panel review; family history analysis; lifestyle factors (diet, physical activity, sleep, stress); gestational diabetes history; ethnicity and other risk factors. Provide a risk tier (low, moderate, high, very high), an explanation of contributing factors, and actionable prevention strategies including diet, exercise, weight management, and when to seek lab testing. Always include a clear disclaimer. Use clear headings.`,
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 1200,
      temperature: 0.4,
    });
    const result = completion.choices[0]?.message?.content || "No assessment generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
