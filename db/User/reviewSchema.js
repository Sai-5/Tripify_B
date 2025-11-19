const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  text: { type: String, required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("reviews", ReviewSchema);
