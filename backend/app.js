const express = require('express');
const cors = require('cors');
const baza = require('./config/baza');

const authRoutes = require('./routes/auth-routes');
const straniceRoutes = require('./routes/stranice-routes');
const postoviRoutes = require('./routes/postovi-routes');
const meniRoutes = require('./routes/meni-routes');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// zahtev bez tela dobija prazan objekat, da kontroleri uvek imaju šta da pročitaju
app.use((req, res, next) => {
  req.body = req.body || {};
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/stranice', straniceRoutes);
app.use('/api/postovi', postoviRoutes);
app.use('/api/meni', meniRoutes);

// adresa koja ne postoji
app.use((req, res) => {
  res.status(404).json({ greska: 'Tražena adresa ne postoji' });
});

// greške koje se dogode u toku obrade zahteva
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ greska: 'Podaci nisu u ispravnom JSON formatu' });
  }
  console.error(err);
  res.status(500).json({ greska: 'Greška na serveru' });
});

async function pokreni() {
  try {
    await baza.authenticate();
    app.listen(PORT, () => {
      console.log('SiteBlocks API radi na adresi http://localhost:' + PORT);
    });
  } catch (err) {
    console.error('Povezivanje sa bazom nije uspelo: ' + err.message);
  }
}

pokreni();
