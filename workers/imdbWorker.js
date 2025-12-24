const axios = require("axios");
const Movie = require("../models/Movie");

const fetchTopMoviesFromGist = async () => {
  try {
    const url =
      "https://gist.githubusercontent.com/pjbelo/c5e28dbb7a8fea6713a2fd74f1cd80ae/raw/top250movies.json";

    const res = await axios.get(url);
    const data = res.data.top250movies;

    console.log("Top movies sample:", data.slice(0, 5));

    let count = 0;
    for (const m of data) {
      const exists = await Movie.findOne({ title: m.title });
      if (!exists) {
        await Movie.create({
          title: m.title,
          description: m.fullTitle || "",
          rating: parseFloat(m.imDbRating) || 0,
          releaseDate: m.year || "",
          duration: 0,
          poster: m.image || "",
        });
        count++;
      }
    }

    console.log(`✅ Inserted ${count} new movies`);
  } catch (error) {
    console.error("❌ Error fetching movies:", error.message);
  }
};

module.exports = fetchTopMoviesFromGist;
