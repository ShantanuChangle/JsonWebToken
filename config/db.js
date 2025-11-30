const mongoose = require('mongoose');

const connectDB = () => mongoose.connect("mongodb://localhost:27017/jwt");

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect("mongodb://localhost:27017/jwt");
//     console.log(`MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error('MongoDB Error:', error.message);
//     process.exit(1);
//   }
// };

module.exports = connectDB;