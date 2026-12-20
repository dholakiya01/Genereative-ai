import { ChatGroq } from "@langchain/groq"
import { configDotenv } from "dotenv";
configDotenv()

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    apiKey: process.env.GROQ_API_KEY
    // other params...
});

export let getLLmres = async (prompt) => {
    const aimsg = await llm.invoke(prompt);
    return aimsg.content;
}