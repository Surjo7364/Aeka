const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
  url: String,
  user: String
});

module.exports = mongoose.model("images", imageSchema);
