import api from '../../utils/axios'


const createConversation = async ()=>{
    try{
        const response = await api.post('/chat/conversations/',{title:"New Chat"});
        const data = response.data;
        return data;
    }catch(err){
        console.log("Something went wrong while creating conversations ",err)
    }
}

export default createConversation