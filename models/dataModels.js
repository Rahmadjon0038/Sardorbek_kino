const db = require('../config/db');

class MovieModel {
    // Kino qo'shish (faqat admin)
    static createMovie(movieData, callback) {
        const { nom, photo, link, sharh } = movieData;
        const sql = `INSERT INTO movies (nom, photo, link, sharh, created_at) VALUES (?, ?, ?, ?, datetime('now'))`;
        
        db.run(sql, [nom, photo, link, sharh], function(err) {
            if (err) {
                return callback(err, null);
            }
            callback(null, {
                id: this.lastID,
                nom,
                photo,
                link,
                sharh,
                message: "Kino muvaffaqiyatli qo'shildi"
            });
        });
    }

    // Barcha kinolarni olish (user va admin ko'radi)
    static getAllMovies(callback) {
        const sql = `SELECT * FROM movies ORDER BY created_at DESC`;
        
        db.all(sql, [], (err, rows) => {
            if (err) {
                return callback(err, null);
            }
            callback(null, rows);
        });
    }

    // ID bo'yicha kino olish
    static getMovieById(id, callback) {
        const sql = `SELECT * FROM movies WHERE id = ?`;
        
        db.get(sql, [id], (err, row) => {
            if (err) {
                return callback(err, null);
            }
            callback(null, row);
        });
    }

    // Kinoni yangilash (faqat admin)
    static updateMovie(id, nom, photo, link, sharh, callback) {
        const sql = `UPDATE movies SET nom = ?, photo = ?, link = ?, sharh = ?, updated_at = datetime('now') WHERE id = ?`;
        
        db.run(sql, [nom, photo, link, sharh, id], function(err) {
            if (err) {
                return callback(err, null);
            }
            if (this.changes === 0) {
                return callback(new Error("Kino topilmadi"), null);
            }
            callback(null, {
                id,
                nom,
                photo,
                link,
                sharh,
                message: "Kino ma'lumotlari muvaffaqiyatli yangilandi"
            });
        });
    }

    // Kinoni o'chirish (faqat admin)
    static deleteMovie(id, callback) {
        const sql = `DELETE FROM movies WHERE id = ?`;
        
        db.run(sql, [id], function(err) {
            if (err) {
                return callback(err, null);
            }
            if (this.changes === 0) {
                return callback(new Error("Kino topilmadi"), null);
            }
            callback(null, {
                message: "Kino muvaffaqiyatli o'chirildi"
            });
        });
    }

    // Jadval yaratish (initialization uchun)
    static createTable() {
        const sql = `
            CREATE TABLE IF NOT EXISTS movies (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nom TEXT NOT NULL,
                photo TEXT,
                link TEXT,
                sharh TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `;
        
        db.run(sql, (err) => {
            if (err) {
                console.error('Jadval yaratishda xatolik:', err);
            } else {
                console.log('movies jadvali tayyor');
            }
        });
    }
}

module.exports = MovieModel;