const jwt = require("jsonwebtoken");

const verifyToken = (req) => {
  const token = req.cookies.jwt;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.BCRYPT_SECRET);
    return decoded;
  } catch (err) {
    return null;
  }
};

const userAdmin = (req) => {
  const decoded = verifyToken(req);
  if (decoded.role !== "admin") {
    return false;
    // throw new Error("You do not have permission to perform this action");
  }
  return { ok: true, uid: decoded.uid };
};

const loginToken = (user, res) => {
  const signToken = jwt.sign(
    {
      uid: user._id,
      role: user.role,
      userStatus: user.userStatus,
    },
    process.env.BCRYPT_SECRET,
    { expiresIn: "1h" }
  );
  res.cookie("jwt", signToken, {
    httpOnly: true,
    secure: true, //true,
    sameSite: "none",
    maxAge: 3600000,
    path: "/",
  });
  return signToken;
};

module.exports = { verifyToken, userAdmin, loginToken };
