const express = require("express");
const newsController = require("../controller/news.controller");

const route = express.Router();

route.get("/", newsController.getNews);

module.exports = route;
