require('dotenv').config();
const express = require('express');
const connectTODb = require('./config/db')

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get('/',(req,res)=>{
    res.json({msg:"hi from billing service"})
})

connectTODb();

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`)
})