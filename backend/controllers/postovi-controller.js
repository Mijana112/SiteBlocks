const { Post, Stranica } = require('../models');
const { jeTekst } = require('../utils/provere');

// Vraća poruku o grešci, ili null ako su podaci posta ispravni.
function proveriPost(naslov, tekst) {
  if (!jeTekst(naslov, 255)) {
    return 'Naslov je obavezan i može imati najviše 255 znakova';
  }

  if (!jeTekst(tekst, 5000)) {
    return 'Tekst je obavezan i može imati najviše 5000 znakova';
  }

  return null;
}

// Post dodaje svaki prijavljeni korisnik, na stranicu čiji je id poslao.
async function dodajPost(req, res) {
  const { naslov, tekst, stranicaId } = req.body;

  const greska = proveriPost(naslov, tekst);
  if (greska) {
    return res.status(400).json({ greska });
  }

  if (!Number.isInteger(Number(stranicaId))) {
    return res.status(400).json({ greska: 'Stranica nije izabrana' });
  }

  const stranica = await Stranica.findByPk(Number(stranicaId));
  if (!stranica) {
    return res.status(404).json({ greska: 'Stranica ne postoji' });
  }

  const post = await Post.create({
    naslov: naslov.trim(),
    tekst: tekst.trim(),
    stranicaId: stranica.id,
    autorId: req.korisnik.id
  });

  res.status(201).json(post);
}

async function izmeniPost(req, res) {
  const post = await Post.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ greska: 'Post ne postoji' });
  }

  const { naslov, tekst } = req.body;

  const greska = proveriPost(naslov, tekst);
  if (greska) {
    return res.status(400).json({ greska });
  }

  await post.update({ naslov: naslov.trim(), tekst: tekst.trim() });
  res.json(post);
}

async function obrisiPost(req, res) {
  const post = await Post.findByPk(req.params.id);
  if (!post) {
    return res.status(404).json({ greska: 'Post ne postoji' });
  }

  await post.destroy();
  res.json({ poruka: 'Post je obrisan' });
}

module.exports = { dodajPost, izmeniPost, obrisiPost };
