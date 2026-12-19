import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { opcijeSablona } from '../sabloni';
import PrikazStranice from '../components/PrikazStranice';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Nazivi blokova i polja u koja se upisuje njihov sadržaj.
const vrsteBlokova = {
  naslov: { naziv: 'Naslov', polje: 'Tekst naslova' },
  tekst: { naziv: 'Tekst', polje: 'Tekst pasusa' },
  slika: { naziv: 'Slika', polje: 'Adresa slike', primer: 'https://...' }
};

// Uređivač jedne stranice: menjaju se naslov, šablon i sadržaj blokova.
// Sa desne strane se odmah vidi kako stranica izgleda u izabranom šablonu.
function Uredjivac() {
  const { id } = useParams();
  const [naslov, setNaslov] = useState('');
  const [sablon, setSablon] = useState('klasican');
  const [blokovi, setBlokovi] = useState([]);
  const [ucitano, setUcitano] = useState(false);
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');

  useEffect(() => {
    async function ucitajStranicu() {
      try {
        const odgovor = await api.get('/stranice/' + id);
        setNaslov(odgovor.data.naslov);
        setSablon(odgovor.data.sablon);
        setBlokovi(odgovor.data.blokovi);
        setUcitano(true);
      } catch (err) {
        setGreska(porukaGreske(err));
      }
    }

    ucitajStranicu();
  }, [id]);

  function promeniSadrzaj(indeks, sadrzaj) {
    setBlokovi(blokovi.map((blok, i) => (i === indeks ? { ...blok, sadrzaj } : blok)));
  }

  function obrisiBlok(indeks) {
    setBlokovi(blokovi.filter((blok, i) => i !== indeks));
  }

  async function sacuvaj() {
    setPoruka('');
    setGreska('');

    if (!naslov.trim()) {
      setGreska('Unesite naslov stranice');
      return;
    }

    if (blokovi.some((blok) => !blok.sadrzaj.trim())) {
      setGreska('Popunite sve blokove ili obrišite prazne');
      return;
    }

    try {
      await api.put('/stranice/' + id, { naslov, sablon });
      await api.put('/stranice/' + id + '/blokovi', {
        blokovi: blokovi.map((blok) => ({ tip: blok.tip, sadrzaj: blok.sadrzaj }))
      });
      setPoruka('Stranica je sačuvana.');
    } catch (err) {
      setGreska(porukaGreske(err));
    }
  }

  if (!ucitano) {
    return <p className="text-center text-slate-500">{greska || 'Učitavanje...'}</p>;
  }

  // u pregledu se prikazuju samo blokovi u koje je već nešto upisano
  const popunjeni = blokovi.filter((blok) => blok.sadrzaj.trim());

  return (
    <div>
      <p className="mb-2 text-sm">
        <Link to="/admin" className="text-indigo-600 hover:underline">
          &larr; Nazad na administraciju
        </Link>
      </p>
      <h1 className="mb-4 text-2xl font-bold">Uređivanje stranice</h1>

      {poruka && <p className="mb-4 rounded-md bg-green-50 p-3 text-green-700">{poruka}</p>}
      {greska && <p className="mb-4 rounded-md bg-red-50 p-3 text-red-700">{greska}</p>}

      <div className="mb-6 grid items-end gap-3 rounded-lg border border-slate-200 bg-white p-5 md:grid-cols-4">
        <div className="md:col-span-2">
          <Polje naziv="Naslov stranice" vrednost={naslov} promena={setNaslov} />
        </div>
        <Polje naziv="Šablon" vrednost={sablon} promena={setSablon} opcije={opcijeSablona} />
        <div className="flex items-center gap-4">
          <Dugme tekst="Sačuvaj" klik={sacuvaj} />
          <Link to={'/stranica/' + id} className="text-indigo-600 hover:underline">
            Pogledaj na sajtu
          </Link>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold">Blokovi stranice</h2>
            <p className="mb-3 text-sm text-slate-500">Sadržaj bloka se menja u njegovom polju.</p>

            <div className="min-h-40 rounded-md border-2 border-dashed border-slate-300 p-3">
              {blokovi.length === 0 && (
                <p className="py-10 text-center text-slate-400">
                  Stranica još nema blokova.
                </p>
              )}

              {blokovi.map((blok, indeks) => (
                <div key={blok.id} className="mb-3">
                  <div className="rounded-md border border-slate-200 bg-slate-50">
                    <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
                      <span className="text-sm font-semibold text-slate-600">
                        {vrsteBlokova[blok.tip].naziv}
                      </span>
                      <Dugme tekst="Obriši" vrsta="opasno" malo klik={() => obrisiBlok(indeks)} />
                    </div>

                    <div className="p-3">
                      <Polje
                        naziv={vrsteBlokova[blok.tip].polje}
                        vrednost={blok.sadrzaj}
                        promena={(v) => promeniSadrzaj(indeks, v)}
                        redovi={blok.tip === 'tekst' ? 4 : undefined}
                        primer={vrsteBlokova[blok.tip].primer}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="lg:col-span-3">
          <h2 className="mb-3 text-lg font-semibold">Pregled</h2>

          <PrikazStranice stranica={{ naslov, sablon, blokovi: popunjeni }}>
            <p className="font-sans text-sm text-slate-400">Ovde se na sajtu prikazuju objave.</p>
          </PrikazStranice>
        </section>
      </div>
    </div>
  );
}

export default Uredjivac;
