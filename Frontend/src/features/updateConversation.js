import api from "../../utils/axios";

const updateConversation = async(title,convoId)=>{
    try{
        const data = await api.patch(`/chat/conversations/${convoId}`,{title:title})
        return data
    }catch(err){
        console.log("error occured while updating title ",err)
    }
}

export default updateConversation;