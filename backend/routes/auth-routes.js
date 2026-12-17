const express = require('express');
const auth = require('../controllers/auth-controller');
const { potrebnaPrijava } = require('../middleware/prijava');

const router = express.Router();

router.post('/registracija', auth.registracija);
router.post('/prijava', auth.prijava);
router.post('/odjava', potrebnaPrijava, auth.odjava);

module.exports = router;
