import OpenAI from "openai";
import { log } from "./terminal.ts";
import { TOOLS } from './coding.ts';
import { runTool, type Input } from './tools.ts';
process.loadEnvFile();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, });
const model = process.env.OPENAI_API_MODEL;
const tools = TOOLS.map((entry) => entry.definition);

export async function runAgent(messages: OpenAI.Responses.ResponseInput) {
    while (true) {
        const response = await client.responses.create({ model: model, max_output_tokens: 16_000, input: messages, tools });

        // Append the whole output, never just the text: the history only ever grows.
        messages.push(...(response.output as OpenAI.Responses.ResponseInput));

        for (const item of response.output) {
            if (item.type === "message") {
                for (const part of item.content) {
                    if (part.type === "output_text") log(`\nai> ${part.text}`);
                }
            }
        }

        if (!response.output.some((item) => item.type === "function_call")) return;

        messages.push(...(await runTools(response.output)));
    }
}

async function runTools(content: OpenAI.Responses.ResponseOutputItem[]) {
    const results: OpenAI.Responses.ResponseInputItem.FunctionCallOutput[] = [];

    for (const item of content) {
        if (item.type === 'function_call') {
            log(` ${item.name} ${item.arguments} `)

            try {
                //const output = await runTool(item.name, JSON.parse(item.arguments));
                const output = await runTool(TOOLS, item.name, JSON.parse(item.arguments) as Input);
                results.push({ type: "function_call_output", call_id: item.call_id, output });

            } catch (err) {
                results.push({ type: "function_call_output", call_id: item.call_id, output: String(err) });
            }

        }
    }

    return results;
}