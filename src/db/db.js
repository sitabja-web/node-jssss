const mongoose = require ("mongoose")

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to database successfully");
    } catch (err) {
        console.error("Database connection error:", err.message);
        throw err;
    }
}

module.exports = connectDB