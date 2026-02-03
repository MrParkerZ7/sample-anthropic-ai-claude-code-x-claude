import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  // Agentic loop: streams messages as Claude works
  for await (const message of query({
    prompt: "Hello! What can you help me with today?",
    options: {
      allowedTools: ["Read", "Edit", "Glob", "Grep"],
      permissionMode: "acceptEdits"
    }
  })) {
    // Print human-readable output
    if (message.type === "assistant" && message.message?.content) {
      for (const block of message.message.content) {
        if ("text" in block) {
          console.log(block.text);
        } else if ("name" in block) {
          console.log(`Tool: ${block.name}`);
        }
      }
    } else if (message.type === "result") {
      console.log(`Done: ${message.subtype}`);
    }
  }
}

main().catch(console.error);
