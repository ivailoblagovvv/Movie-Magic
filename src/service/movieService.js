movies = [
  {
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

exports.create = (movieData) => {
  console.log(movieData);
  movies.push(movieData);
};
