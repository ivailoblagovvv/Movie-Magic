const util = require("util");
const jwt = require("jsonwebtoken");
const { SECRET } = require("../config/config");

exports.auth = async (req, res, next) => {
  // GET TOKEN
  const token = req.cookies["auth"];

  if (!token) {
    return next();
  }
  const verify = util.promisify(jwt.verify);

  try {
    const decodedToken = await verify(token, SECRET);

    req.user = decodedToken;
    res.locals.isAuthenticated = true;

    next();
  } catch {
    res.clearCookie("auth");
    res.redirect("/auth/login");
  }
};

exports.isAuth = (req, res, next) => {
  if (!req.user) {
    return res.redirect("/auth/login");
  }
  next();
};
