const express = require("express");
const router = express.Router();
const Treatment = require("../Models/Treatment");
const Medicine = require("../Models/Medicine");
const { logAction } = require("../routes/logsRoute");
const { userAdmin, verifyToken } = require("../utils/tokenFunctions");
const { getPriorityNumber } = require("../utils/treatmentFunctions");

//Get Treatment per User
router.get("/", async (req, res) => {
  const decoded = verifyToken(req);
  if (decoded) {
    try {
      const treatments = await Treatment.find({ userId: decoded.uid });
      return res.status(200).json(treatments);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Post Treatment per User
router.post("/", async (req, res) => {
  const decoded = verifyToken(req);
  const bodyInfo = req.body;
  console.log(bodyInfo);
  if (decoded) {
    try {
      const priority = getPriorityNumber(bodyInfo.priority);
      const newTreatment = new Treatment({
        ...bodyInfo,
        userId: decoded.uid,
        priority,
      });
      console.log(newTreatment);
      const savedTreatment = await newTreatment.save();
      return res.status(201).json(savedTreatment);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Patch Treatment
router.patch("/:id", async (req, res) => {
  const decoded = verifyToken(req);
  const treatmentId = req.params.id;
  const bodyInfo = req.body;
  console.log(bodyInfo);
  console.log(treatmentId);
  if (decoded) {
    try {
      const priority = getPriorityNumber(bodyInfo.priority);
      const updatedTreatment = await Treatment.findOneAndUpdate(
        { _id: treatmentId, userId: decoded.uid },
        { ...bodyInfo, priority },
        { new: true }
      );
      return res.status(200).json(updatedTreatment);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Delete Treatment
router.delete("/:id", async (req, res) => {
  const decoded = verifyToken(req);
  const treatmentId = req.params.id;
  if (decoded) {
    try {
      await Treatment.deleteOne({ _id: treatmentId, userId: decoded.uid });
      return res.status(200).json({ message: "Tratamiento eliminado" });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

module.exports = router;
