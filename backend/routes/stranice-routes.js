const express = require('express');
const stranice = require('../controllers/stranice-controller');
const { potrebnaPrijava, potrebnaUloga } = require('../middleware/prijava');

const router = express.Router();
const samoAdmin = [potrebnaPrijava, potrebnaUloga('admin')];

// stranice sajta mogu da gledaju svi
router.get('/', stranice.sveStranice);
router.get('/pocetna', stranice.pocetnaStranica);
router.get('/:id', stranice.jednaStranica);

// stranice pravi, menja i briše samo administrator
router.post('/', samoAdmin, stranice.dodajStranicu);
router.put('/:id', samoAdmin, stranice.izmeniStranicu);
router.delete('/:id', samoAdmin, stranice.obrisiStranicu);

module.exports = router;
