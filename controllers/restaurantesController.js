const db = require('../database/db'); // Tu conexión a MySQL

// GET /api/restaurantes
exports.getAllRestaurantes = (req, res) => {
    db.query('SELECT * FROM restaurantes', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// GET /api/restaurantes/:id
exports.getRestauranteById = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM restaurantes WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Restaurante no encontrado' });
        res.json(results[0]);
    });
};

// GET /api/restaurantes/:id/platos
exports.getPlatosByRestaurante = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM platos WHERE restaurante_id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};