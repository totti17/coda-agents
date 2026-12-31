import { execSync } from 'child_process';
import { readFile, readdir, writeFile } from "node:fs/promises";
import { tool, type Tool } from "./tools.ts";

export const TOOLS: Tool[] = [
    tool(
        "read_file",
        "Read a text file by it path relative to the project root",
        { path: "like src/index.ts" },
        async ({ path }) => await readFile(path, "utf-8")
    ),
    tool(
        "list_files",
        "List the files in a folder",
        { path: "A folder, like . or src" },
        async ({ path }) =>
            (await readdir(path, { recursive: true }))
                .filter((file) => !file.includes("node_modules"))
                .join("\n"),
    ),
    tool(
        "write_file",
        "Create or overwite a whole file",
        { path: "the path", content: "it is full new content" },
        async ({ path, content }) => {
            await writeFile(path, content);
            return `wrote ${path}`;
        }
    ),
    tool(
        "edit_file",
        "Replace one exact snippet in a file , old must appear exactly once",
        {
            path: "the file",
            old: "the exact text to replace",
            new: "its replacement",
        },
        async ({ path, old, new: replacement }) => {
            const text = await readFile(path, "utf-8");
            if (text.split(old).length !== 2)
                throw new Error("old must appear exactly once in the file");
            await writeFile(path, text.replace(old, replacement));
            return `edited ${path}`;
        }
    ),
]