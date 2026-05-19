const db = require('../database/db');

// GET /api/platos
exports.getAllPlatos = (req, res) => {
    db.query('SELECT * FROM platos', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};