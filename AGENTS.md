# AGENTS.md

## Purpose
This project is a minimal terminal-based coding agent built with Node.js, TypeScript, and the OpenAI Responses API. It lets an agent converse with a user, call local tools, inspect files, and make edits in the repository.

## Project Structure
- `harness.ts` — interactive terminal loop for user input
- `agent.ts` — main agent loop, model calls, tool execution flow
- `tools.ts` — helper for defining function tools
- `coding.ts` — local filesystem tools exposed to the agent
- `terminal.ts` — terminal input/output helpers
- `README.md` — project overview if present

## How to Run
1. Install dependencies:
   - `npm install`
2. Set environment variables:
   - `OPENAI_API_KEY`
   - `OPENAI_API_MODEL`
3. Run the program with your preferred TypeScript runtime.

## Agent Operating Rules
- Treat the repository root as the working directory.
- Prefer minimal, targeted changes.
- Read relevant files before editing them.
- Do not overwrite files unnecessarily.
- Preserve existing behavior unless the user requests a change.
- If a task is ambiguous, ask for clarification.

## File Editing Rules
- Prefer editing existing files over creating new ones unless a new file is clearly needed.
- Keep changes small and easy to review.
- Match the surrounding code style.
- Avoid unrelated refactors.
- When replacing text, ensure the target snippet is unique and exact.

## Tool Usage Guidance
- `read_file`: use to inspect file contents before making changes.
- `list_files`: use to understand repository structure.
- `write_file`: use for creating new files or replacing an entire file when appropriate.
- `edit_file`: use for precise in-place edits when the target text appears exactly once.

## Coding Conventions
- Keep code simple and readable.
- Follow the existing TypeScript and import style already used in the repo.
- Avoid adding dependencies unless necessary.
- Prefer straightforward implementations over abstraction.

## Safety
- Do not modify secrets or environment configuration unless explicitly asked.
- Do not delete files unless explicitly asked.
- Do not make speculative changes outside the user’s request.

## Notes for Future Agents
- This repository currently appears to be a lightweight prototype.
- Some files may be minimal or incomplete.
- Check `README.md` and the main entry files first when orienting yourself.
