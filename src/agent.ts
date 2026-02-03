import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function prompt(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function runAgent(userPrompt: string) {
  for await (const message of query({
    prompt: userPrompt,
    options: {
      allowedTools: ["Read", "Edit", "Glob", "Grep"],
      permissionMode: "acceptEdits"
    }
  })) {
    if (message.type === "assistant" && message.message?.content) {
      for (const block of message.message.content) {
        if ("text" in block) {
          console.log(block.text);
        } else if ("name" in block) {
          console.log(`[Tool: ${block.name}]`);
        }
      }
    } else if (message.type === "result") {
      return;
    }
  }
}

async function main() {
  console.log("Agent (type 'exit' to quit)\n");
  console.log("Note: Each query starts fresh - no conversation memory.\n");

  while (true) {
    const userInput = await prompt("You: ");

    if (userInput.toLowerCase() === "exit") {
      console.log("Goodbye!");
      rl.close();
      break;
    }

    if (!userInput.trim()) continue;

    console.log("\nAgent:");
    await runAgent(userInput);
    console.log();
  }
}

main().catch(console.error);
