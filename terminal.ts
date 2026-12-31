import { createInterface } from "node:readline/promises";
export const terminal = createInterface({ input: process.stdin, output: process.stdout });
export function log(ms: string) {
    console.log(ms);
};
