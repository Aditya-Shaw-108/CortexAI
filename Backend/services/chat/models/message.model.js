const mongoose = require('mongoose');

const msgSchema = mongoose.Schema({
    conversationId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Conversation"
    },
    role:{
        type:String,
        enum:["user","assistant"]
    },
    content:String,
},{timestamps:true})

const msgModel = mongoose.model("Message",msgSchema);
module.exports = msgModel;