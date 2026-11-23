import { ChatOpenAI } from "@langchain/openai"
import { ChatOllama } from "@langchain/ollama"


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
        case "chat" : return ollama;
        case "router" : return ollama;
        default: return ollama;
    }
}

export default getModel;