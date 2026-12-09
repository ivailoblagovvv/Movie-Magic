const router = require("express").Router();

const movieServices = require("../service/movieService");

router.get("/", async (req, res) => {
  const movies = await movieServices.getAll().lean();
  res.render("home", { movies });
});

router.get("/about", (req, res) => {
  res.render("about");
});

router.get("/search", (req, res) => {
  const { title, genre, year } = req.query;

  const movieResult = movieServices.search(title, genre, year);

  res.render("search", { movies: movieResult });
});

router.get("/404", (req, res) => {
  res.render("404");
});

module.exports = router;
