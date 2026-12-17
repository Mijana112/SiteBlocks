const jwt = require('jsonwebtoken');

const TAJNI_KLJUC = process.env.JWT_KLJUC || 'siteblocks-tajni-kljuc';

// Propušta samo zahteve koji u zaglavlju imaju ispravan token: Authorization: Bearer <token>
function potrebnaPrijava(req, res, next) {
  const zaglavlje = req.headers.authorization || '';
  const token = zaglavlje.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ greska: 'Morate biti prijavljeni' });
  }

  try {
    // u tokenu su id i uloga korisnika, pa su posle provere dostupni kontrolerima
    req.korisnik = jwt.verify(token, TAJNI_KLJUC);
    next();
  } catch (err) {
    res.status(401).json({ greska: 'Prijava je istekla, prijavite se ponovo' });
  }
}

// Propušta samo navedene uloge, npr. potrebnaUloga('admin', 'urednik').
function potrebnaUloga(...uloge) {
  return (req, res, next) => {
    if (!uloge.includes(req.korisnik.uloga)) {
      return res.status(403).json({ greska: 'Nemate pravo na ovu akciju' });
    }
    next();
  };
}

module.exports = { potrebnaPrijava, potrebnaUloga, TAJNI_KLJUC };
