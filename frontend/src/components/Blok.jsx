// Jedan blok stranice. Šta se prikazuje zavisi od tipa bloka, a izgled od šablona stranice.
function Blok({ blok, izgled }) {
  if (blok.tip === 'naslov') {
    return <h2 className={izgled.naslov}>{blok.sadrzaj}</h2>;
  }

  if (blok.tip === 'slika') {
    return <img src={blok.sadrzaj} alt="" className={izgled.slika} />;
  }

  return <p className={izgled.tekst}>{blok.sadrzaj}</p>;
}

export default Blok;
