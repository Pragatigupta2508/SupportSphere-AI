import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import natural from "natural";
import { trainingData } from "@/lib/intents";

const classifier = new natural.BayesClassifier();

trainingData.forEach((item) => {
  classifier.addDocument(item.text, item.intent);
});

classifier.train();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {
  try {
    const { message, history } =
  await req.json();

  const chatHistory = history
  ?.slice(-10)
  .map(
    (msg: any) =>
      `${msg.sender}: ${msg.text}`
  )
  .join("\n");

    const intent = classifier.classify(message);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });
const prompt = `
You are SupportSphere AI, a professional customer support assistant.

Intent Detected: ${intent}

Previous Conversation:
${chatHistory || "No previous conversation"}

Current User Message:
"${message}"

Instructions:
- Remember previous messages.
- Continue the conversation naturally.
- Do NOT ask again for information the user already provided.
- Be concise and friendly.
- Never claim you can access real customer databases.
- If information is missing, politely ask for it.
- If the user already provided an email, acknowledge it.
- If the user already provided an order ID, don't ask for it again.
- Act like a real support representative.

Generate a natural customer support response.
`;

    const result = await model.generateContent(
      prompt
    );

    const response =
      result.response.text();

    const classifications = classifier.getClassifications(message);

return NextResponse.json({
  intent,
  confidence: classifications[0]?.value || 0,
  response,
});
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      intent: "unknown",
      response:
        "⚠️ Sorry, I couldn't process your request.",
    });
  }
}