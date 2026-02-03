import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";

async function main() {
  console.log("Starting agent...\n");

  for await (const message of query({
    prompt: "Hello! What can you help me with today?",
    options: {
      allowedTools: ["Read", "Edit", "Glob", "Grep"],
      permissionMode: "acceptEdits"
    }
  })) {
    // Stream different message types
    if (message.type === "assistant" && message.message?.content) {
      for (const block of message.message.content) {
        if ("text" in block) {
          process.stdout.write(block.text);
        } else if ("name" in block) {
          console.log(`\n[Tool: ${block.name}]`);
        }
      }
    } else if (message.type === "result") {
      console.log(`\n\nDone: ${message.subtype}`);
    }
  }
}

main().catch(console.error);
