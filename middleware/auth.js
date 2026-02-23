const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
   const token = req.body.token || req.cookies.token;

    // console.log("token", token)

  try {
   
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    // console.log("req.user ", req.user)

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
    });
  }
};

module.exports = { auth };