const express = require('express');
const router = express.Router();
// Importamos el controlador de restaurantes
const restaurantesController = require('../controllers/restaurantesController');
router.get('/', restaurantesController.getAllRestaurantes);
router.get('/:id', restaurantesController.getRestauranteById);
router.get('/:id/platos', restaurantesController.getPlatosByRestaurante);

module.exports = router;