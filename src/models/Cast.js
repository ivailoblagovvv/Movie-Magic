const mongoose = require("mongoose");
const { validate } = require("./Movie");

const castSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true,
    max: 120,
    min: 12
  },
  born: {
    type: String,
    required: true
  },
  nameInMovie: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true,
    validate: {
      validator(value) {
        return /^https?:\/\//.test(value);
      },
      message: (props) => `${props.value} is invalid url for the castImage! `
    }
  }
});

const Cast = mongoose.model("Cast", castSchema);

module.exports = Cast;
