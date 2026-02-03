# Sample Anthropic AI Claude Code

A Node.js TypeScript project using the Claude Agent SDK to build AI agents.

## Prerequisites

- Node.js 18+
- Claude Code installed ([setup guide](https://code.claude.com/docs/en/setup))
- Anthropic API key ([get one here](https://platform.claude.com/))

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your Anthropic API key to `.env`:
   ```
   ANTHROPIC_API_KEY=your-api-key-here
   ```

Alternatively, run `claude` in your terminal to authenticate - the SDK will use that authentication automatically.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run agent` | Run compiled agent from `dist/` |
| `npm run agent:ts` | Run agent from TypeScript source |
| `npm run chat` | Run compiled chat from `dist/` |
| `npm run chat:ts` | Run chat from TypeScript source |
| `npm run dev` | Run agent with watch mode |

## Project Structure

```
├── src/
│   ├── agent.ts       # Agent SDK with interactive loop (no memory between queries)
│   └── chat.ts        # Direct API with multi-turn conversation memory
├── dist/              # Compiled output
├── package.json
├── tsconfig.json
└── .env.example
```

## Usage

Both examples run as interactive conversations. Type `exit` to quit.

**Chat** (maintains conversation history):
```bash
npm run chat:ts
```

**Agent** (each query is independent):
```bash
npm run agent:ts
```

Or build first and run from `dist/`:
```bash
npm run build
npm run chat   # or npm run agent
```

## Resources

- [Claude Agent SDK Quickstart](https://platform.claude.com/docs/en/agent-sdk/quickstart)
- [Claude Code Documentation](https://code.claude.com/docs/en/setup)
