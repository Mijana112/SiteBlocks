const express = require('express');
const stranice = require('../controllers/stranice-controller');

const router = express.Router();

// stranice sajta mogu da gledaju svi
router.get('/', stranice.sveStranice);
router.get('/:id', stranice.jednaStranica);

module.exports = router;
