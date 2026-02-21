const axios = require("axios");
const News = require("../models/news.model");

const fetchNewsTask = async () => {
  try {
    console.log("Fetching new articles...");
    const apiKey = "pub_a9938fc5e5674a02875639f4ffceba05";
    const url = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en`;

    const response = await axios.get(url);
    const articles = response.data.results;

    for (let item of articles) {
      await News.findOneAndUpdate(
        { article_id: item.article_id },
        {
          title: item.title,
          link: item.link,
          creator: item.creator,
          description: item.description,
          pubDate: item.pubDate,
          language: item.language,
          country: item.country,
          category: item.category,
          image_url: item.image_url,
          datatype: item.datatype,
        },
        { upsert: true, returnDocument: "after" },
      );
    }
    console.log("Database updated successfully!");
  } catch (error) {
    console.error("Error updating news:", error.message);
  }
};

module.exports = fetchNewsTask;
