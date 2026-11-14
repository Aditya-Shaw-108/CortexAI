const express = require('express');
const {createMessage,getMessage} = require('../controllers/message.controller');

const router = express.Router()

router.post("/createMessage/:id", createMessage);
router.get("/getMessage/:id", getMessage);

module.exports = router;