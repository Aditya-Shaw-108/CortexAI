const express = require('express');
const {createMessage,getMessage} = require('../controllers/message.controller');

const router = express.Router()

router.post("/:id", createMessage);
router.get("/:id", getMessage);

module.exports = router;