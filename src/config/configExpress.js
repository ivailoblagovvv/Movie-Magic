const express = require("express");
const path = require("path");
const cookiaParser = require("cookie-parser");

function configExpress(app) {
  app.use(express.static(path.resolve("src/public")));
  app.use(express.urlencoded({ extended: false }));
  app.use(cookiaParser());
  return app;
}

module.exports = configExpress;
