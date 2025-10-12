const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  userStatus: {
    type: Boolean,
    required: true,
  },
  userDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Users", userSchema, "Users");
