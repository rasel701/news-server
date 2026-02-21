const News = require("../models/news.model");

const getAllNews = async (req, res) => {
  try {
    const news = await News.find().sort({ pubDate: -1 });
    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: "Error fetching news from DB" });
  } finally {
    console.log("getAllNews function executed");
  }
};

const getNews = async (req, res) => {
  try {
    const {
      category,
      language,
      country,
      creator,
      startDate,
      endDate,
      datatype,
    } = req.query;
    let filter = {};

    if (category) {
      filter.category = { $in: category.split(",") };
    }

    // language and country filter
    if (language) filter.language = language;
    if (country) filter.country = { $in: [country] };

    // creator filter
    if (creator) {
      filter.creator = { $in: [creator] };
    }

    // content type  filter
    if (datatype) filter.datatype = datatype;

    // date filtering
    if (startDate || endDate) {
      filter.pubDate = {};
      if (startDate) filter.pubDate.$gte = new Date(startDate);
      if (endDate) filter.pubDate.$lte = new Date(endDate);
    }

    const news = await News.find(filter).sort({ pubDate: -1 });
    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: "Error fetching news from DB" });
  }
};

const singleNews = async (req, res) => {
  try {
    const { id } = req.params;
    const news = await News.findOne({ _id: id });
    if (!news) {
      return res.status(404).json({ message: "News article not found" });
    }
    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: "Error fetching news from DB" });
  }
};

module.exports = { getNews, getAllNews, singleNews };
