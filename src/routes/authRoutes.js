const express = require('express');
const { registerUser, authUser } = require('../controllers/authController');
const { validateUser } = require('../middleware/validationMiddleware');
const router = express.Router();

router.post('/register', validateUser, registerUser);
router.post('/login', authUser);

module.exports = router;
