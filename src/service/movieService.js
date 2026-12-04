const movies = [
  {
    _id: 1,
    title: "Jungle Cuise",
    genre: "Adventure",
    director: "Jaume Collet-Serra",
    date: "2021",
    imageUrl: "/img/jungle-cruise.jpeg",
    rating: "5",
    description:
      "Dreaming about saving countless lives and having another adventure, the feisty English feminist and doctor of botany, Dr Lily Houghton, embarks on a peril-laden mission to change the world."
  }
];

exports.getAll = () => {
  return movies.slice(); // [...movies]
};

exports.create = (movieData) => {
  movieData._id = movies[movies.length - 1]._id + 1;
  movies.push(movieData);
};

exports.getOne = (movieId) => {
  const movie = movies.find((movie) => movie._id == movieId);

  return movie
};
