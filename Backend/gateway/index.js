require('dotenv').config();
const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const protected = require('./middleware/auth.middleware');
const getmeController = require('./controllers/getme')
const proxyWithHeader = require('./utils/proxyWithHeader')
const app = express();
const PORT = process.env.PORT;


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.get('/api/getme',protected,getmeController)
app.use('/api/auth/',proxy(process.env.AUTH_SECRET))
app.use('/api/chat/',protected,proxyWithHeader(process.env.CHAT_SECRET))
app.use('/api/agent/',protected,proxyWithHeader(process.env.Agent_SECRET))
app.use('/api/billing/',protected,proxyWithHeader(process.env.BILLING_SECRET))
app.get('/',(req,res)=>{
    res.json({
        message:"GateWay is running",
    });
})

app.listen(PORT,()=>{
    console.log(`App is running on http://localhost:${PORT}`);
})

