import express from 'express'
import upload from '../middlewares/uploadMiddleware.js';
import transcriptionController from '../controllers/transcription.controller.js';


const router = express.Router();


router.post('/transcribe',upload.single('audio'),transcriptionController)

export default router