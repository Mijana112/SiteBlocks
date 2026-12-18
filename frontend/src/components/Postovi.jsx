import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { sabloni } from '../sabloni';
import Polje from './Polje';
import Dugme from './Dugme';

function formatDatuma(datum) {
  return new Date(datum).toLocaleDateString('sr-Latn-RS', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

// Objave (postovi) jedne stranice. Svaki prijavljeni korisnik može da doda objavu,
// a urednik i administrator mogu svaku objavu da izmene ili obrišu.
function Postovi({ stranica, korisnik, posleIzmene }) {
  const [naslov, setNaslov] = useState('');
  const [tekst, setTekst] = useState('');
  const [idIzmene, setIdIzmene] = useState(null);
  const [greska, setGreska] = useState('');
  const forma = useRef(null);

  const izgled = sabloni[stranica.sablon];
  const mozeDaUredjuje = korisnik && (korisnik.uloga === 'urednik' || korisnik.uloga === 'admin');

  function ocistiFormu() {
    setNaslov('');
    setTekst('');
    setIdIzmene(null);
    setGreska('');
  }

  // Podaci izabrane objave se upisuju u formu, pa ista forma služi i za izmenu.
  function zapocniIzmenu(post) {
    setNaslov(post.naslov);
    setTekst(post.tekst);
    setIdIzmene(post.id);
    setGreska('');
    // forma je ispod liste objava, pa se prikaz pomera do nje
    forma.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function sacuvaj(e) {
    e.preventDefault();

    if (!naslov.trim() || !tekst.trim()) {
      setGreska('Unesite naslov i tekst objave');
      return;
    }

    try {
      if (idIzmene) {
        await api.put('/postovi/' + idIzmene, { naslov, tekst });
      } else {
        await api.post('/postovi', { naslov, tekst, stranicaId: stranica.id });
      }
      ocistiFormu();
      posleIzmene();
    } catch (err) {
      setGreska(porukaGreske(err));
    }
  }

  async function obrisi(post) {
    if (!window.confirm('Obrisati objavu "' + post.naslov + '"?')) {
      return;
    }

    try {
      await api.delete('/postovi/' + post.id);
      ocistiFormu();
      posleIzmene();
    } catch (err) {
      setGreska(porukaGreske(err));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className={izgled.naslov}>Objave</h2>

      {stranica.postovi.length === 0 && (
        <p className="font-sans text-sm text-slate-500">Na ovoj stranici još nema objava.</p>
      )}

      {stranica.postovi.map((post) => (
        <div key={post.id} className={izgled.post}>
          <h3 className="font-bold">{post.naslov}</h3>
          <p className="whitespace-pre-line">{post.tekst}</p>
          <p className="mt-1 font-sans text-sm text-slate-500">
            {post.autor.ime}, {formatDatuma(post.createdAt)}
          </p>

          {mozeDaUredjuje && (
            <div className="mt-2 flex gap-2">
              <Dugme tekst="Izmeni" vrsta="sporedno" malo klik={() => zapocniIzmenu(post)} />
              <Dugme tekst="Obriši" vrsta="opasno" malo klik={() => obrisi(post)} />
            </div>
          )}
        </div>
      ))}

      {korisnik ? (
        <form ref={forma} onSubmit={sacuvaj} className="flex flex-col gap-3 font-sans">
          <h3 className="font-semibold">{idIzmene ? 'Izmena objave' : 'Nova objava'}</h3>
          <Polje naziv="Naslov" vrednost={naslov} promena={setNaslov} />
          <Polje naziv="Tekst" redovi={3} vrednost={tekst} promena={setTekst} />

          {greska && <p className="text-sm text-red-600">{greska}</p>}

          <div className="flex gap-2">
            <Dugme tekst={idIzmene ? 'Sačuvaj izmene' : 'Objavi'} tip="submit" />
            {idIzmene && <Dugme tekst="Odustani" vrsta="sporedno" klik={ocistiFormu} />}
          </div>
        </form>
      ) : (
        <p className="font-sans text-sm text-slate-500">
          <Link to="/prijava" className="text-indigo-600 underline">
            Prijavite se
          </Link>{' '}
          da biste dodali objavu.
        </p>
      )}
    </div>
  );
}

export default Postovi;
