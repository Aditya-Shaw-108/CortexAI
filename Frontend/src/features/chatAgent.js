import api from "../../utils/axios";


const chatAgent = async (prompt,conversationId,selectedAgent)=>{
    try{
        console.log(selectedAgent)
        const response = await api.post('/agent/agentresponse/',{prompt,conversationId,selectedAgent});
        const data = response.data;
        return data;
    }catch(err){
        console.log("Something went wrong while connecting chat agent ",err)
    }
}

export default chatAgent
