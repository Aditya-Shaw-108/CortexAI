const app = require('../config/firebase');
const {getAuth} = require('firebase-admin/auth');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken')

const loginController = async (req,res) => {
    try{
        const {token} = req.body;
        console.log(token)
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


module.exports= {loginController}