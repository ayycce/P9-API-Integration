const express = require('express');
const controller = require('../controllers/weather.controller');

const router = express.Router();

// Definisi Endpoint
// URL: /api/weather?city=NamaKota
router.get('/', controller.getByCity);

module.exports = router;