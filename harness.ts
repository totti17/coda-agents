import OpenAI from "openai";
import { createInterface } from "node:readline/promises";

process.loadEnvFile();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, });
const model = process.env.OPENAI_API_MODEL;
const terminal = createInterface({ input: process.stdin, output: process.stdout });
const messages: OpenAI.Responses.ResponseInput = [];


while (true) {
  const ask = await terminal.question('\nYou> ');
  if (!ask) continue;

  messages.push({ role: 'user', content: ask });

  const response = await client.responses.create({
    model: model,
    max_output_tokens: 16_000,
    input: messages,
  });
  messages.push({ role: 'assistant', content: response.output_text });

  for (const item of response.output) {
    if (item.type === 'message') {
      for (const block of item.content) {
        if (block.type === 'output_text') {
          console.log(block.text);
        }
      }
    }
  }

}