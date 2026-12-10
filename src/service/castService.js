const Cast = require("../models/Cast");

exports.create = (castData) => {
  return Cast.create(castData);
};

exports.getAll = () => {
  return Cast.find();
};
