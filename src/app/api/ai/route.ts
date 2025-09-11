import { type NextRequest } from "next/server";
import { streamText } from 'ai';
import { openRouter } from "@/ai/open-router";
import { tools } from "@/ai/tools";

export async function GET(request: NextRequest) {
  const { messages } = await request.json()

  const result = await streamText({
    model: openRouter.chat('google/gemini-2.5-flash'),
    tools,
    messages,
    maxSteps: 1,
    toolChoice: 'required',
    system: `
      Sempre responda em markdown sem aspas no início ou fim da mensagem.
    `
  })

  return result.toDataStreamResponse()
}
