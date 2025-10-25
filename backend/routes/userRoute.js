const express = require("express");
const router = express.Router();
const Reminders = require("../Models/Treatment");
const Medicines = require("../Models/Medicine");
const { logAction } = require("../routes/logsRoute");
const { userAdmin, verifyToken } = require("../utils/tokenFunctions");

//Get User Data
router.get("/", async (req, res) => {
  const decoded = verifyToken(req);
  if (decoded) {
    try {
      const medicines = await Medicines.find({ userId: decoded.uid });
      const reminders = await Reminders.find({ userId: decoded.uid });
      return res
        .status(200)
        .json({ medicines, reminders, userName: decoded.name });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }
});
module.exports = router;
