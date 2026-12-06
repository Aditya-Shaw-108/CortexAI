const mongoose = require('mongoose');

const connectTODb  = async()=>{
    try{
        await mongoose.connect(process.env.MONGODBURI);
        console.log('connected to Database')
    }catch(err){
        console.log("Error occured while connecting to Database ",err)
    }
}

module.exports = connectTODb;