const mongoose = require('mongoose');

const connectToDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODBURI);
        console.log("connected to database")
    }catch(err){
        console.log('Error occured while onnecting to databse', err);
    }
}

module.exports = connectToDb;