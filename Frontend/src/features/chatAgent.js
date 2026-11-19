import api from "../../utils/axios";


const chatAgent = async (prompt,conversationId)=>{
    try{
        const response = await api.post('/agent/agentresponse/',{prompt,conversationId});
        const data = response.data;
        return data;
    }catch(err){
        console.log("Something went wrong while connecting chat agent ",err)
    }
}

export default chatAgent
