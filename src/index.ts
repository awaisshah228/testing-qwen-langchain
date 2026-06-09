import { createAgent, tool } from "langchain";
import * as z from "zod";
import { ChatOllama } from "@langchain/ollama";

// 1. Instantiate the ChatOllama model
const model = new ChatOllama({
  baseUrl: "http://localhost:11434",
  model: "qwen2.5:14b",
  temperature: 0.7,

});

// 2. Define your tool
const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

// 3. Initialize the agen
const agent = createAgent({
  model: model,
  tools: [getWeather],
});

console.log("Agent is thinking...\n");

// 4. Stream the response chunks in real-time
const stream = await agent.stream(
  {
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  },
  { streamMode: "messages" } // Forces LangChain to emit message chunks/tokens directly
);

for await (const [message, metadata] of stream) {
  // Ensure message.content is a string before processing
  if (typeof message?.content === "string") {
    if (typeof message?.content === "string") { process.stdout.write(message.content); }
  }
}

console.log("\n\nDone!");