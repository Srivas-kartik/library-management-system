const jwt = require("jsonwebtoken");

module.exports = function(req, res, next){
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json("Access Denied ❌");
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;
    next();

  } catch (err) {
    res.status(400).json("Invalid Token ❌");
  }
};