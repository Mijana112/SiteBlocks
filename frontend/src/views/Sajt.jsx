import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api, { porukaGreske } from '../api';
import PrikazStranice from '../components/PrikazStranice';
import Postovi from '../components/Postovi';

// Javni deo aplikacije: prikazuje jednu stranicu sajta po njenom šablonu.
// Na adresi / je početna stranica, a na adresi /stranica/:id stranica sa tim brojem.
function Sajt({ korisnik }) {
  const { id } = useParams();
  const [stranica, setStranica] = useState(null);
  const [greska, setGreska] = useState('');

  async function ucitajStranicu() {
    try {
      const odgovor = await api.get(id ? '/stranice/' + id : '/stranice/pocetna');
      setStranica(odgovor.data);
      setGreska('');
    } catch (err) {
      setStranica(null);
      setGreska(porukaGreske(err));
    }
  }

  // stranica se učitava pri otvaranju i svaki put kada se promeni broj u adresi
  useEffect(() => {
    ucitajStranicu();
  }, [id]);

  if (greska) {
    return <p className="mx-auto max-w-3xl rounded-md bg-red-50 p-4 text-red-700">{greska}</p>;
  }

  if (!stranica) {
    return <p className="text-center text-slate-500">Učitavanje...</p>;
  }

  return (
    <PrikazStranice stranica={stranica}>
      <Postovi
        key={stranica.id}
        stranica={stranica}
        korisnik={korisnik}
        posleIzmene={ucitajStranicu}
      />
    </PrikazStranice>
  );
}

export default Sajt;
