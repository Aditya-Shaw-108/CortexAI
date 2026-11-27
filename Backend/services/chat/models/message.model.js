const mongoose = require('mongoose');

const msgSchema = mongoose.Schema({
    conversationId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Conversation",
        required: true
    },
    role:{
        type:String,
        enum:["user","assistant"],
        required: true
    },
    content:{
        type: String,
        required: true
    },
    images:{
        type:[String],
        required:true
    },
    artifacts:[{ 
        id:Number,
        category:String,
        title:String,
        files:[{
            name:String,
            content:String
        }]

    }]
},{timestamps:true})

const msgModel = mongoose.model("Message",msgSchema);
module.exports = msgModel;