const mongoose = require('mongoose');

const connectTODb = async()=>{
    try{
        await mongoose.connect(process.env.MONGODBURI);

    }catch(err){
        console.log(`Something went wrong while connecting to Db ${err}`);
    }
}

module.exports = connectTODb;