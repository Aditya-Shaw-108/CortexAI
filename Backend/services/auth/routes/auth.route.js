const express = require('express');
const {loginController,logoutController} = require('../controllers/auth.controller');

const router = express.Router();

router.post('/login',loginController);
router.get('/logout',logoutController);

module.exports = router;