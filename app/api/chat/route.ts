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

const fallbackResponses: Record<string, string> = {
  order:
    "📦 Please share your Order ID and I'll help you track it.",

  return:
    "↩️ Returns are accepted within 30 days of purchase.",

  shipping:
    "🚚 Standard shipping takes 3–5 business days.",

  payment:
    "💳 We accept UPI, Cards, Net Banking and Wallets.",

  contact:
    "📞 Please contact support@supportsphere.ai",

  hours:
    "🕐 Our support team is available Monday to Friday, 9AM–6PM.",
};

export async function POST(req: Request) {
  let intent = "unknown";

  try {
    const { message, history } = await req.json();

    const chatHistory = history
      ?.slice(-10)
      .map(
        (msg: any) =>
          `${msg.sender}: ${msg.text}`
      )
      .join("\n");

    intent = classifier.classify(message);

    console.log(
      "API KEY EXISTS:",
      !!process.env.GEMINI_API_KEY
    );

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
- Do NOT ask again for information already provided.
- Be concise and friendly.
- Never claim you can access real customer databases.
- If information is missing, politely ask for it.
- If the user already provided an email, acknowledge it.
- If the user already provided an order ID, don't ask for it again.
- Act like a real support representative.

Generate a natural customer support response.
`;

    console.log("CALLING GEMINI...");

    const result = await model.generateContent(
      prompt
    );

    console.log(
      "GEMINI RESPONSE RECEIVED"
    );

    const response =
      result.response.text();

    const classifications =
      classifier.getClassifications(
        message
      );

    return NextResponse.json({
      intent,
      confidence:
        classifications[0]?.value || 0,
      response,
    });
  } catch (error: any) {
  console.error("FULL ERROR:", error);

  if (
    error?.message?.includes("Too Many Requests") ||
    error?.message?.includes("429")
  ) {
    return NextResponse.json({
      intent,
      response:
        "⚠️ SupportSphere AI is currently experiencing high traffic. Please try again in a minute.",
    });
  }

  return NextResponse.json({
    intent,
    response:
      "⚠️ Sorry, something went wrong. Please try again.",
    });
}
}