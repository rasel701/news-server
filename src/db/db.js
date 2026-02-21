const mongoose = require("mongoose");

async function connectedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

module.exports = connectedDB;
