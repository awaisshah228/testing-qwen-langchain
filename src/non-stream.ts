// import { createAgent, tool } from "langchain";
// import * as z from "zod";
// import { ChatOllama } from "@langchain/ollama";

// // 1. Use ChatOllama for better tool-calling support
// const model = new ChatOllama({
//   baseUrl: "http://localhost:11434",
//   model: "qwen2.5:14b",
//   temperature: 0.7,
// });

// // 2. Your tool definition is perfect
// const getWeather = tool(
//   (input) => `It's always sunny in ${input.city}!`,
//   {
//     name: "get_weather",
//     description: "Get the weather for a given city",
//     schema: z.object({
//       city: z.string().describe("The city to get the weather for"),
//     }),
//   }
// );

// // 3. Pass the model instance directly to createAgent
// const agent = createAgent({
//   model: model, // Pass the object, not a string like "ollam:qwen..."
//   tools: [getWeather],
// });

// // 4. Invoke the agent
// const result = await agent.invoke({
//   messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
// });

// console.log(result.messages[result.messages.length - 1].content);