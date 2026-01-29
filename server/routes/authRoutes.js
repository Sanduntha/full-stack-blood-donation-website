const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const auth = require('../middleware/auth'); // We need to create this middleware

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);

module.exports = router;
