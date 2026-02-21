const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    article_id: { type: String, unique: true, required: true },
    title: String,
    link: String,
    creator: [String],
    description: String,
    pubDate: Date,
    language: String,
    country: [String],
    category: [String],
    image_url: String,
    datatype: String,
  },
  { timestamps: true },
);

const News = mongoose.model("News", newsSchema);
module.exports = News;
