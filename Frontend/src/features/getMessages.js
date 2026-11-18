import api from "../../utils/axios";

const getMsg = async(id)=>{
    try{
        const response = await api.get(`/chat/messages/getMessage/${id}`)
        const data = response.data
        return data

    }catch(err){
        console.log('Something went wrong while getting messages ',err)
    }
}

export default getMsg;