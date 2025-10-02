const mongoose = require('mongoose');

require('dotenv').config();  
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
           tls: true,
  tlsAllowInvalidCertificates: false,
 
        });
        console.log("✅ MongoDB Connected...");
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        process.exit(1); // stop the app if DB fails
    }
};

module.exports = connectDB;
