import 'dotenv/config'
import express from 'express'
import connectToDb from './config/db.js'

const app = express();

const PORT = process.env.PORT;

app.get('/',(req,res)=>{
    res.json({
        message:'hi from agent'
    })
})

connectToDb();

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})
