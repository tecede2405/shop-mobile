// database.js
const mongoose = require('mongoose');
require('dotenv').config(); // Đảm bảo dotenv được gọi ở đây nếu cần.

module.exports.connect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
    }
};
