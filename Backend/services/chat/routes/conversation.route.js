const express = require('express');
const {createConversation,getAllConversation,getConversationById,updateConversation,deleteConversation} = require('../controllers/conversation.controller')
const router = express.Router();

router.post('/',createConversation);
router.get('/',getAllConversation);
router.get('/:id',getConversationById);
router.patch('/:id',updateConversation);
router.delete('/:id',deleteConversation);

module.exports = router