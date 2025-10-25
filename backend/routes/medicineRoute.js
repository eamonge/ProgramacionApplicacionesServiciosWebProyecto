const express = require("express");
const router = express.Router();
const Users = require("../Models/Users");
const Logs = require("../Models/Logs");
const Medicine = require("../Models/Medicine");
const { logAction } = require("../routes/logsRoute");
const { userAdmin, verifyToken } = require("../utils/tokenFunctions");

//Get Medicine
router.get("/", async (req, res) => {
  const decoded = verifyToken(req);
  if (decoded) {
    try {
      const medicines = await Medicine.find({ userId: decoded.uid });
      return res.status(200).json(medicines);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Post Medicines
router.post("/", async (req, res) => {
  const decoded = verifyToken(req);
  const medicineInfo = req.body;
  if (decoded) {
    try {
      const newMedicine = new Medicine({
        ...medicineInfo,
        userId: decoded.uid,
      });
      await newMedicine.save();
      res.status(200).json({
        message: "New Medicine Added uccessfully",
        _id: newMedicine._id,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Put Medicines
router.put("/:_id", async (req, res) => {
  const decoded = verifyToken(req);
  const { _id } = req.params;
  const medicineBody = req.body;
  console.log(medicineBody);
  if (decoded) {
    try {
      const medicine = await Medicine.findByIdAndUpdate(
        {
          _id, //Parametro
        },
        { $set: medicineBody }, //Datos a actualizar
        { new: true } // Dato actualizado
      );
      return res.status(200).json({
        ok: true,
        message: "La medicina fue actualizada correctamente",
        medicine,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

//Delete Medicine
router.delete("/:_id", async (req, res) => {
  const decoded = verifyToken(req);
  const { _id } = req.params;
  if (decoded) {
    try {
      await Medicine.findByIdAndDelete(_id);
      return res.status(200).json({ message: "Medicina eliminada" });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  } else {
    return res.status(401).json({ message: "No estas autenticado" });
  }
});

module.exports = router;
