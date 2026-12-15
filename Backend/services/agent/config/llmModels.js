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


const groq = new ChatGroq({
    // model: "openai/gpt-oss-120b",
     model: "openai/gpt-oss-20b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    apiKey:process.env.GROQ_API_KEY,
})

const groqSTT = new ChatGroq({
    model: "whisper-large-v3-turbo",
    temperature: 0,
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

const getModel =(agent)=>{
    switch(agent){
        case "router" : return groq;
        case "chat" : return groq;
        case "coding" : return openRouter;
        case "STT" : return groqSTT;
        default: return groq;
    }
}

export default getModel;