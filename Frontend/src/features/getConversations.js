import api from '../../utils/axios'


const getConversations = async ()=>{
    try{
        const response = await api.get('/chat/conversations/');
        const data = response.data;
        return data;
    }catch(err){
        console.log("Something went wrong while getting conversations ",err)
    }
}

export default getConversations