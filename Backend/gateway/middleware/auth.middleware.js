const jwt = require('jsonwebtoken');
const redis = require('../../shared/redis/redis')

const protected = async(req,res,next)=>{
    try{
        const token = req.cookies?.token;

        if(!token){
            return res.status(401).json({
                message:'Unauthoried, Login to Continue',
            })
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const session = await redis.get(`token-${token}`);
        
        if(!session){
            return res.status(401).json({
                message:'Session expired please login again',
            })
        }
        
        const user = JSON.parse(session)

        if(user.userId.toString() !== decoded.id.toString()){
            return res.status(401).json({
                message:'Invalid Session'
            })
        }

        req.user = user;
        next();

    }catch(err){
        return res.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
}

module.exports = protected;