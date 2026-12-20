import { getLLmres } from "./llm.js";
import { getvectorStore } from "./pinecone.js";

// let que = "How many unused leave can dtech10 employee carry forward to next year?";
// let que = "What is timing of dtech10 employee's lunch break?";
// let que = "What is the working hours for dtech10 employees?";
let que = "What is this darshan task about?"; // ans will come i dont know as per condition 

let vectorStore = await getvectorStore();
const result = await vectorStore.similaritySearch(que, 3);
const context = result.map((r) => r.pageContent).join("\n");

const prompt = `Answer the questions from only this context
if the answer is not available in the context, say "I don't know"
Context:${context}
Question: ${que}`;

const response = await getLLmres(prompt);

console.log(response,"///");