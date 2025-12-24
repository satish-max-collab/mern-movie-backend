const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  rating: Number,
  releaseDate: String,
  duration: { type: Number }, // MINUTES ONLY
  poster: String,
});

module.exports = mongoose.model("Movie", movieSchema);
