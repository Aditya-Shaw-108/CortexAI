import axios from 'axios'

const getMessage = async(conversationId)=>{
    try{
        const messages = await axios.get(`${process.env.MESSAGE_ROUTE}messages/getMessage/${conversationId}`);
        return messages.data.data
        
    }catch(err){
        console.log('err occured while getting messages', err);
    }
}

export default getMessage