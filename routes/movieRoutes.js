const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");

const {
  getMovies,
  getMovieById,
  searchMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

// PUBLIC
router.get("/search", searchMovies); // MUST be first
router.get("/", getMovies);
router.get("/:id", getMovieById);

// ADMIN
router.post("/", protect, admin, addMovie);
router.put("/:id", protect, admin, updateMovie);
router.delete("/:id", protect, admin, deleteMovie);

module.exports = router;
