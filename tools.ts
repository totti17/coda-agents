import OpenAI from "openai";

export type Input = Record<string, string>;
export type Tool = { definition: OpenAI.Responses.FunctionTool; run: (input: Input) => Promise<string> };

// Every field is a required string, described in a few words. The descriptions are prompts.
export function tool(name: string, description: string, fields: Input, run: Tool["run"]): Tool {
    const properties = Object.fromEntries(
        Object.entries(fields).map(([key, about]) => [key, { type: "string", description: about }])
    );
    return {
        definition: {
            type: "function",
            name,
            description,
            strict: true,
            parameters: {
                type: "object",
                properties,
                required: Object.keys(fields),
                additionalProperties: false,
            },
        },
        run,
    };
}

export async function runTool(tools: Tool[], name: string, input: Input) {
    const found = tools.find((entry) => entry.definition.name === name);
    if (!found) throw new Error(`No tool called ${name}`);
    return await found.run(input);
}