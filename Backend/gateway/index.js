require('dotenv').config();
const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = process.env.PORT;


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));


app.use('/api/auth/',proxy(process.env.AUTH_SECRET))

app.get('/',(req,res)=>{
    res.json({
        message:"GateWay is running",
    });
})

app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
})
