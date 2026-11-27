import {Annotation, StateSchema } from "@langchain/langgraph";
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
        })
    ).default([]),
    images: z.array(z.string()).default([])  ,
    artifacts:z.array(
        z.object({
        id:z.number(),
        category:z.string(),
        files:z.array(
            z.object({
            name: z.string(),
            content: z.string()
        })
        ),
        title:z.string()
    })
    ).default([])
})

export default agentState;