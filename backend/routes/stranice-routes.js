const express = require('express');
const stranice = require('../controllers/stranice-controller');
const blokovi = require('../controllers/blokovi-controller');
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

// uređivač čuva sve blokove jedne stranice
router.put('/:id/blokovi', samoAdmin, blokovi.sacuvajBlokove);

module.exports = router;
