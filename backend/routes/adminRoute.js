const express = require("express");
const router = express.Router();
const Users = require("../Models/Users");
const Logs = require("../Models/Logs");
const { logAction } = require("../routes/logsRoute");
const { userAdmin } = require("../utils/tokenFunctions");

//Admin User
router.get("/", async (req, res) => {
  try {
    const token = userAdmin(req);
    if (token) {
      return res.status(200).json({ ok: true });
    }
    res.status(404).json({ message: "Admin access denied.", ok: false });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

//Get Logs
router.get("/logs", async (req, res) => {
  try {
    const token = userAdmin(req);
    if (token.ok) {
      const logs = await Logs.find().sort({ timestamp: -1 });
      return res.status(200).json(logs);
    }
    res
      .status(403)
      .json({ message: "You do not have permission to perform this action." });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

//Get Users and Medicine
// router.get("/data", async (req, res) => {
//   try {
//     const token = userAdmin(req);
//     if (token.ok) {
//       const users = await Users.find();
//       const services = await Services.find();
//       return res.status(200).json({ users: users, services: services });
//     }
//     res
//       .status(403)
//       .json({ message: "You do not have permission to perform this action." });
//   } catch (err) {
//     return res.status(500).json({ message: err.message });
//   }
// });

//Post Services
// router.post("/", async (req, res) => {
//   //Body
//   const bodyInfo = req.body;
//   const numericPrice = Number(bodyInfo.ServicePrice.replace(/[^0-9.-]+/g, "")); //Parse price to number
//   try {
//     //Token
//     const token = userAdmin(req);
//     if (token.ok) {
//       //Cleaning the id from the frontend
//       const { _id, ...rest } = bodyInfo;
//       const service = new Services({
//         ...rest,
//         ServicePrice: numericPrice,
//       });
//       await service.save();
//       logAction(`CREATE_SERVICE`, `Service created: ${service._id}`, token.uid);
//       return res
//         .status(201)
//         .json({ message: "Servicio creado exitosamente.", ok: true });
//     }
//     return res.status(403).json({
//       message: "You do not have permission to perform this action.",
//     });
//   } catch (err) {
//     return res.status(500).json({
//       message: "Ocurrió un error al crear el servicio",
//     });
//   }
// });

//Edit User - Services
// router.put("/:_id", async (req, res) => {
//   //Params and Body
//   const { _id } = req.params;
//   const bodyInfo = req.body;
//   const { typeData } = req.query;
//   try {
//     //Token
//     const token = userAdmin(req);
//     if (!typeData) {
//       return res.status(400).json({ message: "typeData is required." });
//     }
//     if (token.ok) {
//       switch (typeData) {
//         case "Services":
//           bodyInfo.ServicePrice = Number(
//             String(bodyInfo.ServicePrice).replace(/[^0-9.-]+/g, "")
//           );
//           const service = await Services.findByIdAndUpdate(
//             { _id },
//             { $set: bodyInfo },
//             { new: true }
//           );
//           //Log
//           logAction(
//             `UPDATE_SERVICE`,
//             `Service updated: ${service._id}`,
//             token.uid
//           );
//           return res.status(200).json({
//             ok: true,
//             message: "El servicio fue actualizado correctamente",
//             service,
//           });

//         case "Users":
//           const user = await Users.findOneAndUpdate(
//             { _id, role: { $ne: "admin" } },
//             { $set: bodyInfo },
//             { new: true }
//           );
//           //Logs
//           logAction(`UPDATE_USER`, `User updated: ${user._id}`, token.uid);
//           return res.status(200).json({
//             ok: true,
//             message: "El usuario fue actualizado correctamente",
//             user,
//           });
//         default:
//           return res.status(400).json({ message: "Invalid typeData." });
//       }
//     }
//   } catch (err) {
//     return res.status(403).json({
//       ok: false,
//       message: "You do not have permission to perform this action.",
//     });
//   }
// });

//Delete User - Medicine
// router.delete("/:_id", async (req, res) => {
//   //Params and Body
//   const { _id } = req.params;
//   const { typeData } = req.query;
//   try {
//     //Token
//     const token = userAdmin(req);
//     if (!typeData) {
//       return res.status(400).json({ message: "typeData is required." });
//     }

//     if (token.ok) {
//       switch (typeData) {
//         case "Services":
//           const service = await Services.deleteOne({ _id });
//           logAction(`DELETE_SERVICE`, `Service deleted: ${_id}`, token.uid);
//           return res
//             .status(200)
//             .json({ message: "Servicio eliminado correctamente. ", ok: true });
//         //User
//         case "Users":
//           const user = await Users.findOneAndDelete({
//             _id,
//             role: { $ne: "admin" },
//           });
//           if (!user) {
//             return res.status(400).json({
//               message:
//                 "No se pudo eliminar el usuario. Es posible que no exista o sea un administrador.",
//               ok: false,
//             });
//           }
//           logAction(`DELETE_USER`, `User deleted: ${_id}`, token.uid);

//           return res.status(200).json({
//             message: "Usuario eliminado correctamente.",
//             ok: true,
//           });
//         default:
//           return res.status(404).json({ message: "Invalid typeData." });
//       }
//     } else {
//       return res.status(403).json({
//         message: "You do not have permission to perform this action.",
//         ok: false,
//       });
//     }
//   } catch (err) {
//     return res.status(403).json({ message: err.message });
//   }
// });

module.exports = router;
