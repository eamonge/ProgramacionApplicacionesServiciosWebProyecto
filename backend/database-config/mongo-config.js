const mongoose = require("mongoose");

const connectMongoDB = () => {
  const MongoURL = process.env.MongoDBURL;
  return mongoose
    .connect(MongoURL)
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.log("Error connecting to MongoDB", err);
    });
};

module.exports = { connectMongoDB };