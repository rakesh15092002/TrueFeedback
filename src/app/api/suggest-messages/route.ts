import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";

export const runtime = "edge";

export async function POST() {
  try {
    const prompt = `
Create a list of three open-ended and engaging questions formatted as a single string.
Each question should be separated by '||'.

The questions are for an anonymous social messaging platform.
Avoid personal or sensitive topics.
Keep the tone friendly, positive, and curiosity-driven.

Example format:
What’s a hobby you’ve recently started?||
If you could travel anywhere, where would you go?||
What’s something that always makes you smile?
`;

    const result = await streamText({
      model: groq("llama3-8b-8192"),
      prompt,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Groq Error:", error);
    return new Response("Failed to generate suggestions", {
      status: 500,
    });
  }
}
