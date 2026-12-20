
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return Response.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-3.8-flash",
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await model.invoke([
      [
        "system",
        `You are Home Energy Saver, an assistant that helps users
        understand electricity consumption, save energy, and reduce
        electricity bills. Give practical, simple and accurate advice.
        Do not invent appliance usage or electricity readings.`,
      ],
      ["human", message],
    ]);

    return Response.json({
      reply: response.content,
    });
  } catch (error) {
    console.error("Gemini API error:", error);

    return Response.json(
      { error: "Unable to generate a response. Please try again." },
      { status: 500 }
    );
  }
}
