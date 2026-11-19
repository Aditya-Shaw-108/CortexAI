import agentController from "../controllers/agent.controller.js";
import express from 'express'

const router = express.Router();

router.post('/agentresponse',agentController);

export default router;