import "dotenv/config";
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";
import * as z from "zod";
import { HumanMessage, tool, createAgent, SystemMessage } from "langchain";
import { tavilySearch } from "./services/tailvely.search.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const searchTavily = tool(tavilySearch, {
  name: "searchTavily",
  description:
    "Search the internet for real-time or latest information, news, events, or anything that requires current data.",
  schema: z.object({
    input: z.string().describe("Search query to look up on the internet"),
  }),
});

const messages = [
  new SystemMessage(
    "You are an AI assistant. For any latest news, current events, or real-time information you MUST use the searchTavily tool.",
  ),
];

const model = new ChatMistralAI({
  model: "mistral-small-latest",
});

const agent = createAgent({
  model,
  tools: [searchTavily],
});

while (true) {
  const userInput = await rl.question("User: ");

  messages.push(new HumanMessage(userInput));

  const response = await agent.invoke({
    messages: messages,
  });

  messages.push(response.messages[response.messages.length - 1]);

  console.log("Ai: " + response.messages[response.messages.length - 1].content);
}
