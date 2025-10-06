const express = require('express');
const router = express.Router();
const MovieController = require('../controllers/movieController');

// Barcha kinolarni olish (user va admin uchun)
// GET /api/movies
router.get('/', MovieController.getAllMovies);

// ID bo'yicha kino olish (user va admin uchun)
// GET /api/movies/1
router.get('/:id', MovieController.getMovieById);

// Admin routes (keyinchalik auth middleware qo'shiladi)
// Kino qo'shish (faqat admin)
// POST /api/movies
router.post('/', MovieController.addMovie);

// Kinoni yangilash (faqat admin)
// PUT /api/movies/1
router.put('/:id', MovieController.updateMovie);

// Kinoni o'chirish (faqat admin)
// DELETE /api/movies/1
router.delete('/:id', MovieController.deleteMovie);

module.exports = router;