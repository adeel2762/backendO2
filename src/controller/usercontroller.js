const User = require('../models/usermodel');

// @desc Register new user
// @route POST /api/users/register
// @access Public
const registerUser = async (req, res) => {
    try {
        const { name,cardnumnber,expirydate,cvv } = req.body;

        const user = new User({  name:name, cardnumber:cardnumnber,
            expirydate:expirydate,Cvv:cvv });
        await user.save();

        res.status(201).json({ message: "User registered successfully", user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Get all users
// @route GET /api/users
// @access Public
const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, getUsers };
