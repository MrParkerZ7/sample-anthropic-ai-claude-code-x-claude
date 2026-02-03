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
| `npm run agent:stream` | Run compiled agent with streaming |
| `npm run agent:stream:ts` | Run agent streaming from source |
| `npm run chat` | Run compiled chat from `dist/` |
| `npm run chat:ts` | Run chat from TypeScript source |
| `npm run chat:stream` | Run compiled chat with streaming |
| `npm run chat:stream:ts` | Run chat streaming from source |
| `npm run dev` | Run agent with watch mode |

## Project Structure

```
├── src/
│   ├── agent.ts         # Agent SDK example (autonomous tasks)
│   ├── agent-stream.ts  # Agent SDK with streaming output
│   ├── chat.ts          # SDK example (direct API calls)
│   └── chat-stream.ts   # SDK with streaming output
├── dist/                # Compiled output
├── package.json
├── tsconfig.json
└── .env.example
```

## Usage

Build and run agent:
```bash
npm run build
npm run agent
```

Or run directly from source:
```bash
npm run agent:ts
```

Run chat example:
```bash
npm run build
npm run chat
```

Or run from source:
```bash
npm run chat:ts
```

## Resources

- [Claude Agent SDK Quickstart](https://platform.claude.com/docs/en/agent-sdk/quickstart)
- [Claude Code Documentation](https://code.claude.com/docs/en/setup)
