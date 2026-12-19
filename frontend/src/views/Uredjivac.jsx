import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { opcijeSablona } from '../sabloni';
import PrikazStranice from '../components/PrikazStranice';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Vrste blokova koje administrator može da prevuče na stranicu.
const vrsteBlokova = {
  naslov: { naziv: 'Naslov', polje: 'Tekst naslova' },
  tekst: { naziv: 'Tekst', polje: 'Tekst pasusa' },
  slika: { naziv: 'Slika', polje: 'Adresa slike', primer: 'https://...' }
};

// Uređivač jedne stranice: blokovi se prevlače iz ponude na stranicu, a prevlačenjem
// im se menja i redosled. Sa desne strane se odmah vidi kako stranica izgleda u šablonu.
function Uredjivac() {
  const { id } = useParams();
  const [naslov, setNaslov] = useState('');
  const [sablon, setSablon] = useState('klasican');
  const [blokovi, setBlokovi] = useState([]);
  const [ucitano, setUcitano] = useState(false);
  // šta se trenutno prevlači: { tip } je novi blok iz ponude, a { indeks } blok sa stranice
  const [prevuceni, setPrevuceni] = useState(null);
  // mesto na koje bi blok bio spušten, da se na njemu prikaže linija
  const [mesto, setMesto] = useState(null);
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

  function pocniPrevlacenje(e, sta) {
    // šta se prevlači pamti se u stanju komponente, a ovde se postavlja samo oznaka,
    // jer neki pregledači bez nje ne započinju prevlačenje
    e.dataTransfer.setData('application/json', '{}');
    setPrevuceni(sta);
  }

  // Pregledač dozvoljava spuštanje samo tamo gde se u ovom događaju pozove preventDefault.
  function iznad(e, novoMesto) {
    e.preventDefault();
    e.stopPropagation();
    setMesto(novoMesto);
  }

  function spusti(e, novoMesto) {
    e.preventDefault();
    e.stopPropagation();

    if (!prevuceni) {
      return;
    }

    const novi = [...blokovi];

    if (prevuceni.tip) {
      // novi blok iz ponude se ubacuje na izabrano mesto, a sadržaj mu se upisuje posle
      novi.splice(novoMesto, 0, { id: 'novi-' + Date.now(), tip: prevuceni.tip, sadrzaj: '' });
    } else {
      // blok sa stranice se vadi sa starog mesta i ubacuje na novo
      const blok = novi.splice(prevuceni.indeks, 1)[0];
      // kada se izvadi blok koji je bio iznad novog mesta, to mesto se pomera za jedan naviše
      const pomereno = prevuceni.indeks < novoMesto ? novoMesto - 1 : novoMesto;
      novi.splice(pomereno, 0, blok);
    }

    setBlokovi(novi);
    zavrsiPrevlacenje();
  }

  function zavrsiPrevlacenje() {
    setPrevuceni(null);
    setMesto(null);
  }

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
          {/* ponuda ostaje na vrhu prozora (sticky) i kada je lista blokova duga */}
          <section className="sticky top-3 z-10 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Ponuda blokova</h2>
            <p className="mb-3 text-sm text-slate-500">Prevucite blok na mesto u donjem okviru.</p>

            <div className="flex gap-3">
              {Object.keys(vrsteBlokova).map((tip) => (
                <div
                  key={tip}
                  draggable
                  onDragStart={(e) => pocniPrevlacenje(e, { tip })}
                  onDragEnd={zavrsiPrevlacenje}
                  className="cursor-grab rounded-md border border-indigo-300 bg-indigo-50 px-4 py-2 font-medium text-indigo-700"
                >
                  {vrsteBlokova[tip].naziv}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold">Blokovi stranice</h2>
            <p className="mb-3 text-sm text-slate-500">
              Redosled se menja prevlačenjem bloka za njegovo zaglavlje.
            </p>

            <div
              onDragOver={(e) => iznad(e, blokovi.length)}
              onDrop={(e) => spusti(e, blokovi.length)}
              className="min-h-40 rounded-md border-2 border-dashed border-slate-300 p-3"
            >
              {blokovi.length === 0 && (
                <p className="py-10 text-center text-slate-400">
                  Stranica je prazna. Prevucite ovde prvi blok.
                </p>
              )}

              {blokovi.map((blok, indeks) => (
                <div
                  key={blok.id}
                  onDragOver={(e) => iznad(e, indeks)}
                  onDrop={(e) => spusti(e, indeks)}
                  className={prevuceni && prevuceni.indeks === indeks ? 'opacity-40' : ''}
                >
                  <div className={'my-1 h-1 rounded ' + (mesto === indeks ? 'bg-indigo-500' : '')} />

                  <div className="rounded-md border border-slate-200 bg-slate-50">
                    <div
                      draggable
                      onDragStart={(e) => pocniPrevlacenje(e, { indeks })}
                      onDragEnd={zavrsiPrevlacenje}
                      className="flex cursor-move items-center justify-between border-b border-slate-200 px-3 py-2"
                    >
                      <span className="text-sm font-semibold text-slate-600">
                        &#8597; {vrsteBlokova[blok.tip].naziv}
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

              <div
                className={'my-1 h-1 rounded ' + (mesto === blokovi.length ? 'bg-indigo-500' : '')}
              />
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
