const express = require('express');
const { registerUser,getUsers } = require('../controller/usercontroller');
const router = express.Router();
router.post('/register',registerUser );
router.get('/user', getUsers);
module.exports = router;
