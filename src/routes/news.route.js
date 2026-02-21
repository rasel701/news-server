const express = require("express");
const newsController = require("../controller/news.controller");

const route = express.Router();

route.get("/all-news", newsController.getAllNews);

route.get("/", newsController.getNews);

route.get("/single-news/:id", newsController.singleNews);

module.exports = route;
