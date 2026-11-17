import api from "../../utils/axios";

const logout = async()=>{
    try{
        const response = await api.get('/auth/logout');
        return response.data
    }catch(err){
        console.log("something went wrong while logging out ",err)
    }
}

export default logout