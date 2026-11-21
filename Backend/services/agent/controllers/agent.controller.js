import axios from 'axios'
import graph from '../graph/graph.js';


const agentController = async(req,res)=>{
    try{

        const {prompt,conversationId} = req.body;

        // console.log(conversationId,prompt)
        // console.log(`${process.env.MESSAGE_ROUTE}${conversationId}`)

        await axios.post(`${process.env.MESSAGE_ROUTE}messages/createMessage/${conversationId}`,{
            role : "user",
            content: prompt, 
        })

        const result = await graph.invoke({
            prompt,conversationId
        })
        const response = result.aiResponse;

         console.log(result,response)

        await axios.post(`${process.env.MESSAGE_ROUTE}messages/createMessage/${conversationId}`,{
            role : "assistant",
            content: response, 
        })

        return res.status(200).json({
            response
        })


    }catch(err){
        return res.status(500).json({
            message:`Something went wrong while getting response from agent, ${err}`
        })
    }
}
export default agentController