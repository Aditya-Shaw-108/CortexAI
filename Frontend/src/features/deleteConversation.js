import api from '../../utils/axios'


const deleteConversation = async (convoId)=>{
    try{
        const response = await api.delete(`/chat/conversations/${convoId}`);
        const data = response.data;
        return data;
    }catch(err){
        console.log("Something went wrong while creating conversations ",err)
    }
}

export default deleteConversation