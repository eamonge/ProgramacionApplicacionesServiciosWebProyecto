const express = require("express");
const router = express.Router();
const Reminders = require("../Models/Treatment");
const { logAction } = require("../routes/logsRoute");
const { userAdmin, verifyToken } = require("../utils/tokenFunctions");

//Get Reminders per User
router.get("/", async (req, res) => {
  const decoded = verifyToken(req);
  if (decoded) {
    try {
      const reminders = await Reminders.find({ userId: decoded.uid });
      return res.status(200).json(reminders);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Post Reminder per User
router.post("/", async (req, res) => {
  const decoded = verifyToken(req);
  const bodyInfo = req.body;
  console.log(bodyInfo);
  // if (decoded) {
  //   try {
  //     const newReminder = new Reminders({
  //       ...bodyInfo,
  //       userId: decoded.uid,
  //     });
  //     const savedReminder = await newReminder.save();
  //     return res.status(201).json(savedReminder);
  //   } catch (err) {
  //     return res.status(500).json({ message: err.message });
  //   }
  // } else {
  //   return res.status(401).json({ message: "No estas autenticado" });
  // }
});

module.exports = router;
