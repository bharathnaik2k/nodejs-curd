const mongoose = require('mongoose');

// Connect to MongoDB Database
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error hooking up to Database: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;
