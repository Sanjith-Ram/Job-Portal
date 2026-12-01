const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authenticate = async (req, res, next) => {
  try {
    const jsonToken = req.cookies.token;
    if (!jsonToken) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }
    const decode = jwt.verify(jsonToken, process.env.SECRET_KEY);
    if (!decode) {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }
    const user = await User.findById(decode.userId).select("role");
    if (!user) {
      return res.status(401).json({
        message: "User not found",
        success: false,
      });
    }
    req.id = decode.userId;
    req.role = user.role;
    next();
  } catch (err) {
    console.log(err);
    return res
      .status(401)
      .json({ message: "Invalid or expired token", success: false });
  }
};


const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.role)) {
    return res.status(403).json({ message: "Access denied", success: false });
  }
  next();
};

module.exports = { authenticate, authorize };
