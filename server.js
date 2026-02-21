require("dotenv").config();
const app = require("./src/app");
const connectedDB = require("./src/db/db");
const fetchNewsTask = require("./src/services/news.services");
const cron = require("node-cron");

connectedDB();
fetchNewsTask();

cron.schedule("0 * * * *", fetchNewsTask);
app.listen(3000, (req, res) => {
  console.log("Server is running");
});
