import OpenAI from "openai";
import { readFile } from "node:fs/promises";

export const tools: OpenAI.Responses.Tool[] = [
    {
        type: 'function',
        name: 'read_file',
        description: 'Read text file from the current project, using a path relative to the project root.',
        strict: true,
        parameters: {
            type: 'object',
            properties: {
                path: { type: 'string', description: 'like src/index.ts' },
            },
            required: ['path'],
            additionalProperties: false,
        },
    },
];

export async function runTool(name: string, input: { path: string }) {
    if (name === "read_file") return await readFile(input.path, "utf-8");
    throw new Error("Tool not found");
}