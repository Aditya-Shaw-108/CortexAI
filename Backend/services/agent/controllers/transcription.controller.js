// const transcriptionController = async(req,res)=>{
//     try {
//         console.log("hi");
//         const audioBuffer = req.file.buffer;

//         console.log(audioBuffer,"yoyoyo");

//         res.status(200).json({
//             message: "Audio received successfully"
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: `Error occured while receiving audio ${error.message}`
//         });
//     }
// }

// export default transcriptionController


import Groq from "groq-sdk";
import fs from "fs";
import os from "os";
import path from "path";
import { randomUUID } from "crypto";
import { RunnableLambda } from "@langchain/core/runnables";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const transcribeAudioService = async ({ audioBuffer }) => {
    const filePath = path.join(
        os.tmpdir(),
        `${randomUUID()}.webm`
    );

    try {
        await fs.promises.writeFile(filePath, audioBuffer);

        const transcription = await groq.audio.transcriptions.create({
            file: fs.createReadStream(filePath),
            model: "whisper-large-v3",
            response_format: "json",
            temperature: 0
        });

        return transcription.text;

    } finally {
        await fs.promises.unlink(filePath).catch(() => {});
    }
};

const transcriptionChain = RunnableLambda.from(
    transcribeAudioService
);

const transcriptionController = async (req, res) => {
    try {
        if (!req.file?.buffer) {
            return res.status(400).json({
                success: false,
                message: "Audio file is required"
            });
        }

        const text = await transcriptionChain.invoke({
            audioBuffer: req.file.buffer
        });

        return res.status(200).json({
            success: true,
            text
        });

    } catch (error) {
        console.error("Transcription Error:", error);

        return res.status(500).json({
            success: false,
            message: "Audio transcription failed"
        });
    }
};

export default transcriptionController;
