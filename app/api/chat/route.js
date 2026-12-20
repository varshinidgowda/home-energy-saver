
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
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

    const validMessages = messages
      .filter(
        (item) =>
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string" &&
          item.content.trim()
      )
      .slice(-12);

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return Response.json(
        { error: "Please send a valid message." },
        { status: 400 }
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
      ...validMessages.map((item) => [
        item.role === "assistant" ? "ai" : "human",
        item.content,
      ]),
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
