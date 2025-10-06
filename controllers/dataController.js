const DataModel = require('../models/dataModels');

class DataController {
    // Ma'lumotlarni saqlash
    static saveData(req, res) {
        const { nom, photo, link, sharh } = req.body;

        // Validatsiya
        if (!nom) {
            return res.status(400).json({
                success: false,
                message: "Nom maydoni bo'sh bo'lmasligi kerak"
            });
        }

        DataModel.createData(nom, photo, link, sharh, (err, result) => {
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

    // Barcha ma'lumotlarni olish
    static getAllData(req, res) {
        DataModel.getAllData((err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                count: data.length,
                data: data
            });
        });
    }

    // ID bo'yicha ma'lumot olish
    static getDataById(req, res) {
        const { id } = req.params;

        DataModel.getDataById(id, (err, data) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Server xatoligi",
                    error: err.message
                });
            }

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: "Ma'lumot topilmadi"
                });
            }

            res.status(200).json({
                success: true,
                data: data
            });
        });
    }

    // Ma'lumotni yangilash
    static updateData(req, res) {
        const { id } = req.params;
        const { nom, photo, link, sharh } = req.body;

        // Validatsiya
        if (!nom) {
            return res.status(400).json({
                success: false,
                message: "Nom maydoni bo'sh bo'lmasligi kerak"
            });
        }

        DataModel.updateData(id, nom, photo, link, sharh, (err, result) => {
            if (err) {
                if (err.message === "Ma'lumot topilmadi") {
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

    // Ma'lumotni o'chirish
    static deleteData(req, res) {
        const { id } = req.params;

        DataModel.deleteData(id, (err, result) => {
            if (err) {
                if (err.message === "Ma'lumot topilmadi") {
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

module.exports = DataController;