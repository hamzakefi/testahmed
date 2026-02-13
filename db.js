

require("dotenv").config();
const mongoose = require("mongoose");


function connectDB() {
  const uri = process.env.MONGO_URI;
    console.log("MONGO_URI exists?", !!uri); // should print true
console.log("URI preview:", process.env.MONGO_URI.slice(0, 30));

  mongoose
    .connect(uri)
    .then(() => {
      console.log(" MongoDB connected successfully");
    })
    .catch((err) => {
      console.error(" MongoDB connection error:", err);
    });
}

module.exports = connectDB;
