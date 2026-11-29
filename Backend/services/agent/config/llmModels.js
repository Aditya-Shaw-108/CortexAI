import { ChatOpenAI } from "@langchain/openai"
import { ChatOllama } from "@langchain/ollama"
import { ChatGroq } from "@langchain/groq"
import { ChatOpenRouter } from "@langchain/openrouter";

const  ollama = new ChatOllama({
    // model: "llama3.2", // Changed from "llama2" to  "llama3.2")
    model: "qwen3.5:4b",
    baseUrl: "http://127.0.0.1:11434",
    temperature: 0,
    think: false
    
});

const gemma = new ChatOllama({
    model: "gemma4:e4b",
    baseUrl: "http://127.0.0.1:11434",
    temperature: 0,
    think: false
});

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    apiKey:process.env.GROQ_API_KEY,
})

const openRouter = new ChatOpenRouter({
//   model: "deepseek/deepseek-chat",
  model: "deepseek/deepseek-v4.1-flash-1017",
  temperature: 0,
  maxTokens: 8000,
  modelKwargs: {
        reasoning: {
            effort: "none"
        }
    }
});

// const JAN_Qwen = new ChatOpenAI({
//     model: "Qwen3_5-2B-Uncensored-HauhauCS-Aggressive-Q4_K_M",
//     temperature: 0,
//     apiKey: process.env.JAN_API_KEY,  
//     configuration: {
//         baseURL: "http://127.0.0.1:1337/v1",
//     },
// });


const getModel =(agent)=>{
    switch(agent){
        case "router" : return groq;
        case "chat" : return groq;
        case "coding" : return openRouter;
        default: return groq;
    }
}

export default getModel;