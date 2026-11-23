import redis from '../../../shared/redis/redis.js'
import getMessage from '../utils/getmessage.js';

export const getMemory = async(convoId)=>{
    try{
        const key = `messages-${convoId}`;
        const cached = await redis.get(key)
        if(cached){
            return JSON.parse(cached);
        }
        const message = await getMessage(convoId)
        await redis.set(key,JSON.stringify(message),"EX",24*60*60)
        // console.log("from memory.js",message);   
        return message;
    }catch(err){
        console.log('err occured while getting memory', err);
    }
}

export const addMsg = async(convoId,role,content)=>{
    try{
        const key = `messages-${convoId}`;
        const rawMsg = await redis.get(key);
        const msg = rawMsg?JSON.parse(rawMsg):[]
        // console.log(msg,"from memort") 
        msg.push({role,content})
        if (msg.length>20) msg.shift()
        await redis.set(key,JSON.stringify(msg),"EX",24*60*60)

    }catch(err){
        console.log('err occured while getting memory', err);
    }
}

 
