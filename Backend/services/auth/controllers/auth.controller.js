const app = require('../config/firebase');
const {getAuth} = require('firebase-admin/auth');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const redis = require('../../../shared/redis/redis');

const loginController = async (req,res) => {
    try{
        const {token} = req.body;
        const decoded = await getAuth(app).verifyIdToken(token);

        let user = await userModel.findOne({
            firebaseUID:decoded.uid,
        });


        if(!user){
            user = await userModel.create({
                firebaseUID:decoded.uid,
                name:decoded.name,
                email:decoded.email,
                avatar:decoded.picture,
            })
        }


        const session = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn: "7d"})

        await redis.set(`token-${session}`,JSON.stringify({
            userId:user._id,
            name:user.name,
            email:user.email,
            avatar:user.avatar,
        }), "EX", 7*24*60*60)

        res.cookie('token', session,{ 
           httpOnly: true, 
           secure: false,
           sameSite: 'lax',
           maxAge: 7 * 24 * 60 * 60 * 1000 
        })

        return res.status(200).json({user})

    }catch(err){
        return res.status(500).json({
            message: `Login Error: ${err}`
        })
    }
}

const logoutController = async (req,res) =>{
    try{
        const session = req.cookies?.token;

        await redis.del(`token-${session}`)

        res.clearCookie('token', {
            httpOnly: true
        })

        return res.status(200).json({
            message:"logged out SucessFully"
        })

    }catch(err){
        return res.status(500).json({
            message:"Error occured while logging out",
            err
        })
    }
}


module.exports= {loginController,logoutController}