import 'dotenv/config'
import express from 'express'
import connectToDb from './config/db.js'
import agentRotues from './routes/agent.routes.js';
import transcribeRoute from './routes/transcription.route.js'
const app = express();

const PORT = process.env.PORT;

app.use(express.json());


app.use('/',agentRotues)
app.use('/',transcribeRoute)

app.get('/health',(req,res)=>{
    res.json({
        message:'hi from agent'
    })
})

connectToDb();

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})
