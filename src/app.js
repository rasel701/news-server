const express = require("express");
const app = express();

app.use(express.json());

const newsRoute = require("./routes/news.route");
app.use("/api/news", newsRoute);

module.exports = app;
