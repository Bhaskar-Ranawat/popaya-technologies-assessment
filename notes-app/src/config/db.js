const mongoose = require("mongoose");
const { mongo } = require("./config");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(mongo, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error("Error connecting MongoDB");
    process.exit(1);
  }
};

module.exports = connectDB;
