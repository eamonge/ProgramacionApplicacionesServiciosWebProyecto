const mongoose = require("mongoose");

const logsSchema = new mongoose.Schema({
  action: { type: String, required: true },
  description: { type: String, required: true },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: true,
  },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Logs", logsSchema, "Logs");
