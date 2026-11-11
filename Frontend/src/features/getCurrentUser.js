import  api from '../../utils/axios'

const getCurrentUser = async(req,res)=>{
    try{
        const {data} = await api.get('/getme');
        return data

    }catch(err){
        console.log('error while getting user',err);
        return null;
    }
}

export default getCurrentUser