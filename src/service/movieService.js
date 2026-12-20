const Movie = require("../models/Movie");

exports.getAll = () => {
  return Movie.find();
};
//TODO: FILTER RESULT IN MONGODB
exports.search = async (title, genre, year) => {
  let result = await Movie.find().lean();

  if (title) {
    result = result.filter((movie) => movie.title.toLowerCase().includes(title.toLowerCase()));
  }

  if (genre) {
    result = result.filter((movie) => movie.genre.toLowerCase() === genre.toLowerCase());
  }

  if (year) {
    result = result.filter((movie) => movie.date == year);
  }

  return result;
};

exports.create = (movieData) => {
  return Movie.create(movieData);
};

exports.edit = (movieId, movieData) => {
  return Movie.findByIdAndUpdate(movieId, movieData);
};

exports.getOne = (movieId) => {
  return Movie.findById(movieId).populate("casts");
};

exports.attach = (movieId, castId) => {
  //TODO validate castId if exist
  //TODO validate if cast isi already added
  return Movie.findByIdAndUpdate(movieId, { $push: { casts: castId } });
};

exports.delete = (movieId) => {
  return Movie.findByIdAndDelete(movieId);
};
