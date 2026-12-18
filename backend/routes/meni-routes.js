const express = require('express');
const meni = require('../controllers/meni-controller');
const { potrebnaPrijava, potrebnaUloga } = require('../middleware/prijava');

const router = express.Router();

// meni se prikazuje svim posetiocima
router.get('/', meni.ceoMeni);

// stavke menija dodaje i uklanja samo administrator
router.post('/', potrebnaPrijava, potrebnaUloga('admin'), meni.dodajStavku);
router.delete('/:id', potrebnaPrijava, potrebnaUloga('admin'), meni.obrisiStavku);

module.exports = router;
