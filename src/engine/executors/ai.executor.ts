import OpenAI from "openai";

import dotenv from "dotenv";

dotenv.config();

const SYSTEM_PROMPT = `
You are an AI workflow assistant.
Return concise and useful responses.
`;

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: process.env.GROQ_BASE_URL,
});

export async function aiExecutor(node: any, context: any) {
  try {
    const previousOutputs = Object.values(context.nodeOutputs);

    const latestOutput = previousOutputs[previousOutputs.length - 1];

    const inputText = JSON.stringify(latestOutput || {}, null, 2);

    const finalPrompt = `
${node.data.prompt}

Previous Workflow Output:
${inputText}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",

      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: finalPrompt,
        },
      ],
    });

    const aiText = response?.choices[0]?.message.content;

    return {
      success: true,

      output: {
        response: aiText,
      },
    };
  } catch (error: any) {
    console.log("AI executor error:", error.message);

    return {
      success: false,

      output: {
        error: "AI execution failed",
      },
    };
  }
}
