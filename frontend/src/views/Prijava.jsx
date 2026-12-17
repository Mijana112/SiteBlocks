import { useState } from 'react';
import api, { porukaGreske } from '../api';
import Polje from '../components/Polje';
import Dugme from '../components/Dugme';

const praznaRegistracija = { ime: '', email: '', lozinka: '', potvrda: '' };

// Na istoj stranici su forma za prijavu i forma za registraciju novog korisnika.
function Prijava({ prijavi }) {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [greskaPrijave, setGreskaPrijave] = useState('');

  const [novi, setNovi] = useState(praznaRegistracija);
  const [greskePolja, setGreskePolja] = useState({});
  const [greskaRegistracije, setGreskaRegistracije] = useState('');
  const [poruka, setPoruka] = useState('');

  function promeniNovog(polje, vrednost) {
    setNovi({ ...novi, [polje]: vrednost });
  }

  async function posaljiPrijavu(e) {
    e.preventDefault();
    setGreskaPrijave('');

    if (!email || !lozinka) {
      setGreskaPrijave('Unesite email i lozinku');
      return;
    }

    try {
      const odgovor = await api.post('/auth/prijava', { email, lozinka });
      prijavi(odgovor.data);
    } catch (err) {
      setGreskaPrijave(porukaGreske(err));
    }
  }

  // Proverava polja registracije i vraća greške po poljima.
  // Prazan objekat znači da je sve ispravno popunjeno.
  function proveriRegistraciju() {
    const greske = {};

    if (!novi.ime.trim()) {
      greske.ime = 'Unesite ime i prezime';
    }
    if (!/^\S+@\S+\.\S+$/.test(novi.email)) {
      greske.email = 'Unesite ispravnu email adresu';
    }
    if (novi.lozinka.length < 6) {
      greske.lozinka = 'Lozinka mora imati najmanje 6 znakova';
    }
    if (novi.potvrda !== novi.lozinka) {
      greske.potvrda = 'Lozinke se ne poklapaju';
    }

    return greske;
  }

  async function posaljiRegistraciju(e) {
    e.preventDefault();
    setGreskaRegistracije('');
    setPoruka('');

    const greske = proveriRegistraciju();
    setGreskePolja(greske);
    if (Object.keys(greske).length > 0) {
      return;
    }

    try {
      await api.post('/auth/registracija', {
        ime: novi.ime.trim(),
        email: novi.email,
        lozinka: novi.lozinka
      });
      // email novog naloga se upisuje u formu za prijavu, da korisnik unese samo lozinku
      setEmail(novi.email);
      setLozinka('');
      setNovi(praznaRegistracija);
      setPoruka('Nalog je napravljen. Sada možete da se prijavite.');
    } catch (err) {
      setGreskaRegistracije(porukaGreske(err));
    }
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      <form
        onSubmit={posaljiPrijavu}
        noValidate
        className="flex flex-col gap-4 self-start rounded-lg border border-slate-200 bg-white p-6"
      >
        <h1 className="text-2xl font-bold">Prijava</h1>

        {poruka && <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">{poruka}</p>}

        <Polje naziv="Email" tip="email" vrednost={email} promena={setEmail} />
        <Polje naziv="Lozinka" tip="password" vrednost={lozinka} promena={setLozinka} />

        {greskaPrijave && <p className="text-sm text-red-600">{greskaPrijave}</p>}

        <div>
          <Dugme tekst="Prijavi se" tip="submit" />
        </div>
      </form>

      <form
        onSubmit={posaljiRegistraciju}
        noValidate
        className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6"
      >
        <h2 className="text-2xl font-bold">Registracija</h2>
        <p className="text-sm text-slate-500">
          Novi nalog dobija ulogu korisnika, koji može da dodaje objave na stranice sajta.
        </p>

        <Polje
          naziv="Ime i prezime"
          vrednost={novi.ime}
          promena={(v) => promeniNovog('ime', v)}
          greska={greskePolja.ime}
        />
        <Polje
          naziv="Email"
          tip="email"
          primer="ime@primer.rs"
          vrednost={novi.email}
          promena={(v) => promeniNovog('email', v)}
          greska={greskePolja.email}
        />
        <Polje
          naziv="Lozinka"
          tip="password"
          vrednost={novi.lozinka}
          promena={(v) => promeniNovog('lozinka', v)}
          greska={greskePolja.lozinka}
        />
        <Polje
          naziv="Ponovite lozinku"
          tip="password"
          vrednost={novi.potvrda}
          promena={(v) => promeniNovog('potvrda', v)}
          greska={greskePolja.potvrda}
        />

        {greskaRegistracije && <p className="text-sm text-red-600">{greskaRegistracije}</p>}

        <div>
          <Dugme tekst="Napravi nalog" tip="submit" />
        </div>
      </form>
    </div>
  );
}

export default Prijava;
