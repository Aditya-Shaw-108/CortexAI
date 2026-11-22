const conversationModel = require("../models/conversation.model");
const msgModel = require("../models/message.model");


const createConversation = async (req,res)=>{
    try{
        const userId = req.headers["x-user-id"];

        if(!userId){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const convo = await conversationModel.create({
            userId
        })

        return res.status(201).json({
            message: "Conversation created successfully",
            convo
        })


    }catch(err){
        return res.status(500).json({
            
            message:`Something went Wrong ${err}`
        })
    }
}

const getAllConversation = async (req,res)=>{
    try{
        const userId = req.headers["x-user-id"];

        if(!userId){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const convo = await conversationModel.find({userId}).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Conversations fetched successfully",
            convo
        })

    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}

const getConversationById = async (req,res)=>{
    try{
        const userId = req.headers["x-user-id"];
        const id = req.params.id;

        if(!userId){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const convo = await conversationModel.findOne({
            userId,
            _id:id
        })

        if(!convo){
            return res.status(404).json({
                message:"Conversation not found"
            })
        }

        return res.status(200).json({
            message: "Conversation fetched successfully",
            convo
        })

    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}

const updateConversation = async (req,res)=>{
    try{
        const userId = req.headers["x-user-id"];
        const id = req.params.id;
        const {title} = req.body;


        if(!userId){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        if(typeof title !== "string" || !title.trim()){
            return res.status(400).json({
                message: "Valid title is required"
            });
        }


        const convo = await conversationModel.updateOne({
            userId,
            _id:id
        },{
           $set: { title:title.trim() }
        })

        if(convo.matchedCount === 0){
            return res.status(404).json({
                message:"Conversation not found"
            })
        }

        return res.status(200).json({
            message: "Conversation updated successfully",
        })

    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}

// add feature to delete all messages when a conversation is deleted 

const deleteConversation  = async (req,res)=>{
    try{
        const userId = req.headers["x-user-id"];
        const id = req.params.id;

        if(!userId){
            return res.status(401).json({
                message:"unauthorized"
            })
        }

        const convo = await conversationModel.findOneAndDelete({
            userId,
            _id:id
        })

        if(!convo){
            return res.status(404).json({
                message:"Conversation not found"
            })
        }

        const msg = await msgModel.deleteMany({
            conversationId:id
        })

        return res.status(200).json({
            message: "Conversation deleted successfully",
        })

    }catch(err){
        return res.status(500).json({
            message:`Something went Wrong ${err}`
        })
    }
}



module.exports = {createConversation,getAllConversation,getConversationById,updateConversation,deleteConversation}
