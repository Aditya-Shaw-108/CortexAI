import mongoose from 'mongoose'

const connectToDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODBURI);
        console.log("connected to database")
    }catch(err){
        console.log("Error while connecting to database", err)
    }
}
export default connectToDb;