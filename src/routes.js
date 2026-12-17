const router = require("express").Router();

const homeController = require("./controllers/homeController");
const movieController = require("./controllers/movieController");
const castController = require("./controllers/castController");
const authConttroller = require("./controllers/authController");

router.use(homeController);
router.use(movieController);
router.use("/cast", castController);
router.use("/auth", authConttroller);

router.get("/*splat", (req, res) => {
  res.redirect("/404");
});

module.exports = router;
