const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");

const SECRET = "sda79a5sda67s49fg5a7h78a588h8a8hhh5";

exports.register = (userData) => {
  return User.create(userData);
};

exports.login = async (email, password) => {
  // Get user from db
  const user = await User.findOne({ email });
  //check if user exists
  if (!user) {
    throw new Error("Cannot find username or password");
  }

  // check if password is valid
  isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error("Cannot find username or password");
  }
  // generate jwt token
  const payload = {
    _id: user._id,
    email: user.email
  };
  const sign = promisify(jwt.sign);
  const token = await sign(payload, SECRET, { expiresIn: "3h" });
  //return token
  return token;
};
