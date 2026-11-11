require('dotenv').config();
const express = require('express');
const connectTODb = require('./config/db');
const authRoutes = require('./routes/auth.route');
const cookieParser = require('cookie-parser');


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));






const PORT = process.env.PORT;

connectTODb();

app.use('/',authRoutes)

app.get('/',(req,res)=>{
    res.json({
        message:"Auth is running",
    });
})





app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
})