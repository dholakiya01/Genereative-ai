import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import { stdin, stdout } from "process";
import rl from "readline/promises";
import { getLLmres } from "./src/llm.js";
dotenv.config();

// const readline = rl.createInterface({
//   input: stdin,
//   output: stdout,
// });

// // const userInput = await readline.question("Enter Your message: ");
// // console.log(userInput);

// const llm = new ChatGroq({
//   model: "openai/gpt-oss-120b",
//   apiKey: process.env.GROK_API_KEY,
// });

// while (true) {
//   const userInput = await readline.question("Enter Your message: ");
//   //   const response = await llm.invoke(userInput); // Its normal

//   const response = await llm.stream([
//     {
//       role: "user",
//       content: userInput,
//     },
//   ]); // Its Strem based

//   for await (const chunk of response) {
//     // console.log(chunk.contents);
//     process.stdout.write(chunk.content);
//   }
//   process.stdout.write("\n");
//   console.log(response, ":response...");
// }


// llm.js here

let prompt = "How many unused leave can dtech10 employee carry forward to next year?";

let response = await getLLmres(prompt);
console.log(response)