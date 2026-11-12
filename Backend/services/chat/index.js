require('dotenv').config();
const express =require('express');
const connectToDb = require('./config/db')

const app = express();

const PORT = process.env.PORT


app.get('/',(req,res)=>{
    res.json({
        message:' hi from Chat'
    })
})


connectToDb();
app.listen(PORT,()=>{
    console.log(`Chat is running on port http://localhost:${PORT}`)
})