const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Korisnik } = require('../models');
const { TAJNI_KLJUC } = require('../middleware/prijava');
const { jeTekst } = require('../utils/provere');

// Pregledaču se šalju samo ovi podaci o korisniku. Lozinka ostaje u bazi.
function podaciKorisnika(korisnik) {
  return { id: korisnik.id, ime: korisnik.ime, email: korisnik.email, uloga: korisnik.uloga };
}

async function registracija(req, res) {
  const { ime, email, lozinka } = req.body;

  if (!jeTekst(ime, 255) || !jeTekst(email, 255) || !jeTekst(lozinka, 255)) {
    return res.status(400).json({ greska: 'Ime, email i lozinka su obavezni' });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ greska: 'Email adresa nije ispravna' });
  }

  if (lozinka.length < 6) {
    return res.status(400).json({ greska: 'Lozinka mora imati najmanje 6 znakova' });
  }

  const zauzet = await Korisnik.findOne({ where: { email } });
  if (zauzet) {
    return res.status(409).json({ greska: 'Već postoji nalog sa ovom email adresom' });
  }

  // lozinka se čuva kao heš, a novi nalog uvek dobija ulogu običnog korisnika
  const hes = await bcrypt.hash(lozinka, 10);
  const korisnik = await Korisnik.create({
    ime: ime.trim(),
    email,
    lozinka: hes,
    uloga: 'korisnik'
  });

  res.status(201).json(podaciKorisnika(korisnik));
}

async function prijava(req, res) {
  const { email, lozinka } = req.body;

  if (!jeTekst(email, 255) || !jeTekst(lozinka, 255)) {
    return res.status(400).json({ greska: 'Unesite email i lozinku' });
  }

  const korisnik = await Korisnik.findOne({ where: { email } });
  const lozinkaJeTacna = korisnik && (await bcrypt.compare(lozinka, korisnik.lozinka));

  if (!lozinkaJeTacna) {
    return res.status(401).json({ greska: 'Pogrešan email ili lozinka' });
  }

  // u token se upisuju id i uloga, pa server pri svakom zahtevu zna ko ga šalje
  const sadrzaj = { id: korisnik.id, uloga: korisnik.uloga };
  const token = jwt.sign(sadrzaj, TAJNI_KLJUC, { expiresIn: '1d' });

  res.json({ token, korisnik: podaciKorisnika(korisnik) });
}

// Server ne pamti tokene, pa se odjava završava brisanjem tokena u pregledaču.
function odjava(req, res) {
  res.json({ poruka: 'Odjavljeni ste' });
}

module.exports = { registracija, prijava, odjava };
