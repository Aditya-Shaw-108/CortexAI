require('dotenv').config();
const express =require('express');
const connectToDb = require('./config/db');
const convoRoutes = require('./routes/conversation.route');
const msgRoutes = require('./routes/message.route');

const app = express();

app.use(express.json())

const PORT = process.env.PORT





app.use('/conversations',convoRoutes);
app.use('/messages',msgRoutes)


app.get('/',(req,res)=>{
    res.json({message:' hi from Chat'})
})

connectToDb();
app.listen(PORT,()=>{
    console.log(`Chat is running on port http://localhost:${PORT}`)
})