const express = require("express");
const router = express.Router();
const Users = require("../Models/Users");
const bcrypt = require("bcrypt");
const { logAction } = require("../routes/logsRoute");
const { hashPassword } = require("../utils/hashPassword");
const {
  loginToken,
  verifyToken,
  userAdmin,
} = require("../utils/tokenFunctions");

//Check Authentication
router.get("/", async (req, res) => {
  try {
    const decoded = await verifyToken(req);
    if (decoded) {
      res.status(200).json({ authenticated: true });
    }
    res.status(404).json({ authenticated: false });
  } catch (err) {
    res.status(401).json({ authenticated: false });
  }
});

//Login
router.post("/login", async (req, res) => {
  //User Data
  const user = req.body;
  try {
    const foundUser = await Users.findOne({ email: user.email });
    if (!foundUser) {
      return res.status(404).json({
        message: "Error al iniciar sesión. Por favor, inténtalo de nuevo.",
      });
    }
    const isMatch = await bcrypt.compare(user.password, foundUser.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Error al iniciar sesión. Por favor, inténtalo de nuevo.",
      });
    }
    if (foundUser.role === "admin") {
      logAction(
        "LOGIN_ADMIN",
        `Admin logged in: ${foundUser._id}`,
        foundUser._id
      );
    }
    //Generate and set Cookie
    loginToken(foundUser, res);
    return res.status(200).json({ message: "Login successful." });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});
//Register
router.post("/", async (req, res) => {
  //User Data
  const user = req.body;
  try {
    const existingUser = await Users.findOne({ email: user.email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists." });
    }
    const newPassword = await hashPassword(user.password);
    const newUser = new Users({
      ...user,
      password: newPassword,
      role: "admin",
      userStatus: true,
    });
    await newUser.save();
    return res.status(201).json({ message: "User created successfully." });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

//Delete Token
router.delete("/", async (req, res) => {
  const admin = userAdmin(req);
  if (admin.ok) {
    logAction("LOGOUT_ADMIN", `Admin logged out: ${admin.uid}`, admin.uid);
  }
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: true, //true,
    sameSite: "none",
    path: "/",
  });

  return res.status(200).send({ ok: true, message: "Logged out" });
});

module.exports = router;
