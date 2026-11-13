const mongoose = require('mongoose');

const conversationSchema = mongoose.Schema({
    title:{
        type:String,
        default:"New Conversation",
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

},{timestamps:true})

const conversationModel = mongoose.model("Conversation",conversationSchema);
module.exports = conversationModel;