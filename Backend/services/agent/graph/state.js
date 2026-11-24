import {StateSchema } from "@langchain/langgraph";
import * as z from "zod";



const agentState = new StateSchema({
    prompt:z.string(),
    aiResponse:z.string(),
    agent:z.string(),
    conversationId:z.string(),
    searchResults: z.array(
        z.object({
            url: z.string(),
            title: z.string(),
            content: z.string(),
            // score: z.number(),
            // raw_content: z.string().nullable(),
            // images: z.array(z.string()).default([]),
            // id: z.string(),
        })
    ).default([]),
    images: z.array(z.string()).default([])  

    
})

export default agentState;