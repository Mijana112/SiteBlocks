const express = require('express');
const cors = require('cors');
const baza = require('./config/baza');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// adresa koja ne postoji
app.use((req, res) => {
  res.status(404).json({ greska: 'Tražena adresa ne postoji' });
});

// greške koje se dogode u toku obrade zahteva
app.use((err, req, res, next) => {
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
