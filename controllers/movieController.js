const MovieModel = require('../models/dataModels');

class MovieController {
    // Kino qo'shish (faqat admin)
    static addMovie(req, res) {
        const { nom, photo, link, sharh } = req.body;

        // Validatsiya
        if (!nom) {
            return res.status(400).json({
                success: false,
                message: "Kino nomi bo'sh bo'lmasligi kerak"
            });
        }

        // Admin tekshirish kerak bo'lsa bu yerda qo'shiladi
        // if (req.user.role !== 'admin') {
        //     return res.status(403).json({
        //         success: false,
        //         message: "Faqat admin kino qo'sha oladi"
        //     });
        // }

        const movieData = { nom, photo, link, sharh };

        MovieModel.createMovie(movieData, (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            res.status(201).json({
                success: true,
                data: result
            });
        });
    }

    // Barcha kinolarni olish (user va admin ko'radi)
    static getAllMovies(req, res) {
        MovieModel.getAllMovies((err, movies) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                count: movies.length,
                data: movies
            });
        });
    }

    // ID bo'yicha kino olish
    static getMovieById(req, res) {
        const { id } = req.params;

        MovieModel.getMovieById(id, (err, movie) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            if (!movie) {
                return res.status(404).json({
                    success: false,
                    message: "Kino topilmadi"
                });
            }

            res.status(200).json({
                success: true,
                data: movie
            });
        });
    }

    // Kinoni yangilash (faqat admin)
    static updateMovie(req, res) {
        const { id } = req.params;
        const { nom, photo, link, sharh } = req.body;

        // Validatsiya
        if (!nom) {
            return res.status(400).json({
                success: false,
                message: "Kino nomi bo'sh bo'lmasligi kerak"
            });
        }

        // Admin tekshirish kerak bo'lsa bu yerda qo'shiladi
        // if (req.user.role !== 'admin') {
        //     return res.status(403).json({
        //         success: false,
        //         message: "Faqat admin kino tahrirlashi mumkin"
        //     });
        // }

        MovieModel.updateMovie(id, nom, photo, link, sharh, (err, result) => {
            if (err) {
                if (err.message === "Kino topilmadi") {
                    return res.status(404).json({
                        success: false,
                        message: err.message
                    });
                }
                
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                data: result
            });
        });
    }

    // Kinoni o'chirish (faqat admin)
    static deleteMovie(req, res) {
        const { id } = req.params;

        // Admin tekshirish kerak bo'lsa bu yerda qo'shiladi
        // if (req.user.role !== 'admin') {
        //     return res.status(403).json({
        //         success: false,
        //         message: "Faqat admin kino o'chira oladi"
        //     });
        // }

        MovieModel.deleteMovie(id, (err, result) => {
            if (err) {
                if (err.message === "Kino topilmadi") {
                    return res.status(404).json({
                        success: false,
                        message: err.message
                    });
                }
                
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                data: result
            });
        });
    }
}

module.exports = MovieController;