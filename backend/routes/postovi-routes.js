const express = require('express');
const postovi = require('../controllers/postovi-controller');
const { potrebnaPrijava, potrebnaUloga } = require('../middleware/prijava');

const router = express.Router();

// post može da doda svaki prijavljeni korisnik
router.post('/', potrebnaPrijava, postovi.dodajPost);

// postove menjaju i brišu urednik i administrator
router.put('/:id', potrebnaPrijava, potrebnaUloga('urednik', 'admin'), postovi.izmeniPost);
router.delete('/:id', potrebnaPrijava, potrebnaUloga('urednik', 'admin'), postovi.obrisiPost);

module.exports = router;
