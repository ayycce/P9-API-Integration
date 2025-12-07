const express = require('express');
const controller = require('../controllers/countries.controller');

const router = express.Router();

// Definisi Endpoint
router.get('/', controller.getAll);                   // URL: /api/countries
router.get('/region/:region', controller.getByRegion); // URL: /api/countries/region/asia
router.get('/name/:name', controller.getByName);       // URL: /api/countries/name/indonesia

module.exports = router;