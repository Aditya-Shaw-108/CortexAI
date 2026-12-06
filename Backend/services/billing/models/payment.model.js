const mongoose = requirre('mongoose');

const paymentSchema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    orderId:{
        type:String,
        required:true
    },
    paymentId:String,
    amount:Number,
    currency:{
        type:String,
        default:"INR"
    },
    credit:{
        type:Number,
    },
    plan:{
        type:String
    },
    status:{
        type:String,
        enum:["created","paid","failed"],
        default:"created"
    }
},{timestamps:true})

const paymentModel = mongoose.create('Payment',paymentSchema);

module.exports = paymentModel;