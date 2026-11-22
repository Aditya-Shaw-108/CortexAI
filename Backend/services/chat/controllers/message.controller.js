const conversationModel = require("../models/conversation.model");
const msgModel = require("../models/message.model");


const createMessage = async (req,res)=>{
    try{
        const conversationId = req.params.id;
        const {content,role} = req.body;
        // const userId = req.headers['x-user-id'];

        // console.log(conversationId,content,role)

        // if(!userId){
        //     return res.status(401).json({
        //         message:"Unauthorized"
        //     })
        // }

        const convo = await conversationModel.findOne({
            _id:conversationId,
            // userId:userId
        })

        if(!convo){
            return res.status(404).json({
                message:"Conversation not found"
            })
        }

        const message = await msgModel.create({
            content,
            conversationId,
            role: role
        })

        return res.status(201).json({
            message: "message created sucessfully",
            data: message
        })



    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}

const getMessage = async (req,res)=>{
    try{
        const conversationId = req.params.id;
        // const userId = req.headers['x-user-id'];

        // if(!userId){
        //     return res.status(401).json({
        //         message:"Unauthorized"
        //     })
        // }

        const convo = await conversationModel.findOne({
            _id:conversationId,
            // userId:userId
        })

        if(!convo){
            return res.status(404).json({
                message:"Conversation not found"
            })
        }

        const message = await msgModel.find({
            conversationId
        }).sort({ createdAt: 1 });

        // if (message.length === 0) {
        //     return res.status(404).json({
        //     message: "Messages not found"
        //     });
        // }



        return res.status(200).json({
            message: "message fetched sucessfully",
            data: message
        })



    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}

module.exports = {createMessage,getMessage}  