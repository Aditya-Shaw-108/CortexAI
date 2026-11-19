import {StateSchema } from "@langchain/langgraph";
import * as z from "zod";



const agentState = new StateSchema({
    prompt:z.string(),
    aiResponse:z.string(),
    agent:z.string(),
    conversationId:z.string()
})

export default agentState;