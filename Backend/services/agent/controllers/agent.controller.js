import axios from 'axios'
import graph from '../graph/graph.js';
import { addMsg } from '../config/memory.js';


const agentController = async(req,res)=>{
    try{

        const {prompt,conversationId,selectedAgent} = req.body;
        

        await axios.post(`${process.env.MESSAGE_ROUTE}messages/createMessage/${conversationId}`,{
            role : "user",
            content: prompt, 
        })

        const result = await graph.invoke({
            prompt,conversationId,agent:selectedAgent
        })
        const response = result.aiResponse;

        await addMsg(conversationId,"user",prompt)
        await addMsg(conversationId,"assistant",response)

        // console.log(result," from agent Controller line 25")

        await axios.post(`${process.env.MESSAGE_ROUTE}messages/createMessage/${conversationId}`,{
            role : "assistant",
            content: result?.aiResponse,
            images: result?.images,
            artifacts:result?.artifacts
        })

        return res.status(200).json({
            response,
            images: result?.images,
            artifacts:result?.artifacts
        })


    }catch(err){
        return res.status(500).json({
            message:`Something went wrong while getting response from agent, ${err}`
        })
    }
}
export default agentController