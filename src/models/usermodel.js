const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    cardnumber: {
        type: Number,
        required: true,
        unique: true
    },
    expirydate: {
        type: Date,
        required: true
    },
    Cvv: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
