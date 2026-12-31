import OpenAI from "openai";
import { terminal } from "./terminal.ts";
import { runAgent } from "./agent.ts";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, });
const model = process.env.OPENAI_API_MODEL;
const messages: OpenAI.Responses.ResponseInput = [];


while (true) {
  const ask = await terminal.question('\nYou> ');
  if (!ask) continue;

  messages.push({ role: 'user', content: ask });
  await runAgent(messages);

}