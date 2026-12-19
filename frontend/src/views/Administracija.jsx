import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import { sabloni, opcijeSablona } from '../sabloni';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

// Stranica administratora: stranice sajta, izbor početne stranice i meni.
function Administracija({ meni, ucitajMeni }) {
  const [stranice, setStranice] = useState([]);
  const [naslov, setNaslov] = useState('');
  const [sablon, setSablon] = useState('klasican');
  const [nazivStavke, setNazivStavke] = useState('');
  const [stranicaStavke, setStranicaStavke] = useState('');
  const [poruka, setPoruka] = useState('');
  const [greska, setGreska] = useState('');
  const navigate = useNavigate();

  async function ucitajStranice() {
    try {
      const odgovor = await api.get('/stranice');
      setStranice(odgovor.data);
    } catch (err) {
      setGreska(porukaGreske(err));
    }
  }

  useEffect(() => {
    ucitajStranice();
  }, []);

  // Šalje izmenu serveru, pa ponovo učitava stranice i meni i prikazuje poruku.
  // Meni se učitava svaki put, jer se brisanjem stranice brišu i njene stavke menija.
  // Vraća true ako je izmena uspela.
  async function izvrsi(izmena, tekstPoruke) {
    setPoruka('');
    setGreska('');

    try {
      await izmena();
      await ucitajStranice();
      await ucitajMeni();
      setPoruka(tekstPoruke);
      return true;
    } catch (err) {
      setGreska(porukaGreske(err));
      return false;
    }
  }

  async function dodajStranicu(e) {
    e.preventDefault();
    setPoruka('');
    setGreska('');

    if (!naslov.trim()) {
      setGreska('Unesite naslov stranice');
      return;
    }

    try {
      const odgovor = await api.post('/stranice', { naslov, sablon });
      // nova stranica se odmah otvara u uređivaču, da joj se doda sadržaj
      navigate('/admin/stranice/' + odgovor.data.id);
    } catch (err) {
      setGreska(porukaGreske(err));
    }
  }

  function postaviPocetnu(stranica) {
    const podaci = { naslov: stranica.naslov, sablon: stranica.sablon, pocetna: true };
    izvrsi(() => api.put('/stranice/' + stranica.id, podaci), 'Početna stranica je promenjena.');
  }

  function obrisiStranicu(stranica) {
    const pitanje = 'Obrisati stranicu "' + stranica.naslov + '" sa svim blokovima i objavama?';
    if (!window.confirm(pitanje)) {
      return;
    }

    izvrsi(() => api.delete('/stranice/' + stranica.id), 'Stranica je obrisana.');
  }

  async function dodajStavku(e) {
    e.preventDefault();

    if (!nazivStavke.trim() || !stranicaStavke) {
      setPoruka('');
      setGreska('Unesite naziv stavke i izaberite stranicu na koju vodi');
      return;
    }

    const podaci = { naziv: nazivStavke, stranicaId: Number(stranicaStavke) };
    const uspelo = await izvrsi(() => api.post('/meni', podaci), 'Stavka je dodata u meni.');

    if (uspelo) {
      setNazivStavke('');
      setStranicaStavke('');
    }
  }

  function obrisiStavku(stavka) {
    izvrsi(() => api.delete('/meni/' + stavka.id), 'Stavka je uklonjena iz menija.');
  }

  const opcijeStranica = stranice.map((stranica) => ({
    vrednost: stranica.id,
    naziv: stranica.naslov
  }));
  opcijeStranica.unshift({ vrednost: '', naziv: 'Izaberite stranicu' });

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Administracija</h1>

      {poruka && <p className="mb-4 rounded-md bg-green-50 p-3 text-green-700">{poruka}</p>}
      {greska && <p className="mb-4 rounded-md bg-red-50 p-3 text-red-700">{greska}</p>}

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-3">
          <h2 className="mb-3 text-lg font-semibold">Stranice sajta</h2>

          <form onSubmit={dodajStranicu} className="mb-5 grid items-end gap-3 sm:grid-cols-5">
            <div className="sm:col-span-2">
              <Polje naziv="Naslov nove stranice" vrednost={naslov} promena={setNaslov} />
            </div>
            <div className="sm:col-span-2">
              <Polje naziv="Šablon" vrednost={sablon} promena={setSablon} opcije={opcijeSablona} />
            </div>
            <Dugme tekst="Napravi" tip="submit" />
          </form>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 text-sm text-slate-500">
                <th className="py-2 font-medium">Naslov</th>
                <th className="py-2 font-medium">Šablon</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {stranice.map((stranica) => (
                <tr key={stranica.id} className="border-b border-slate-100">
                  <td className="py-3 pr-3">
                    <Link to={'/stranica/' + stranica.id} className="font-medium hover:underline">
                      {stranica.naslov}
                    </Link>
                    {stranica.pocetna && (
                      <span className="ml-2 rounded bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                        Početna
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-3">{sabloni[stranica.sablon].naziv}</td>
                  <td className="py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <Dugme
                        tekst="Uredi"
                        malo
                        klik={() => navigate('/admin/stranice/' + stranica.id)}
                      />
                      {!stranica.pocetna && (
                        <Dugme
                          tekst="Postavi za početnu"
                          vrsta="sporedno"
                          malo
                          klik={() => postaviPocetnu(stranica)}
                        />
                      )}
                      {!stranica.pocetna && (
                        <Dugme
                          tekst="Obriši"
                          vrsta="opasno"
                          malo
                          klik={() => obrisiStranicu(stranica)}
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Meni sajta</h2>

          <form onSubmit={dodajStavku} className="mb-5 flex flex-col gap-3">
            <Polje naziv="Naziv stavke" vrednost={nazivStavke} promena={setNazivStavke} />
            <Polje
              naziv="Vodi na stranicu"
              vrednost={stranicaStavke}
              promena={setStranicaStavke}
              opcije={opcijeStranica}
            />
            <div>
              <Dugme tekst="Dodaj u meni" tip="submit" />
            </div>
          </form>

          {meni.length === 0 && <p className="text-slate-500">Meni je prazan.</p>}

          <ol>
            {meni.map((stavka, indeks) => (
              <li
                key={stavka.id}
                className="flex items-center justify-between gap-3 border-t border-slate-100 py-2"
              >
                <span>
                  {indeks + 1}. <strong>{stavka.naziv}</strong>
                  <span className="block text-sm text-slate-500">
                    stranica: {stavka.stranica.naslov}
                  </span>
                </span>
                <Dugme tekst="Ukloni" vrsta="opasno" malo klik={() => obrisiStavku(stavka)} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

export default Administracija;
