require('dotenv').config();
const express = require('express');
const connectTODb = require('./config/db');
const authRoutes = require('./routes/auth.route');
// const cors = require('cors');
const cookieParser = require('cookie-parser');


const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(cors({
//     origin: 'http://localhost:5173/',
//     credentials: true
// }));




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