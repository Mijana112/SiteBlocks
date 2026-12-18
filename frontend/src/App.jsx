import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import api from './api';
import Navigacija from './components/Navigacija';
import Sajt from './views/Sajt';
import Prijava from './views/Prijava';

function App() {
  // prijavljeni korisnik se čuva u pregledaču, da prijava ostane i posle osvežavanja stranice
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const navigate = useNavigate();

  function prijavi(podaci) {
    localStorage.setItem('token', podaci.token);
    localStorage.setItem('korisnik', JSON.stringify(podaci.korisnik));
    setKorisnik(podaci.korisnik);
    navigate('/');
  }

  async function odjavi() {
    try {
      await api.post('/auth/odjava');
    } catch (err) {
      console.log(err.message);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('korisnik');
    setKorisnik(null);
    navigate('/');
  }

  return (
    <>
      <Navigacija korisnik={korisnik} odjavi={odjavi} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<p className="text-slate-500">Sajt još nema stranica.</p>} />
          <Route path="/stranica/:id" element={<Sajt korisnik={korisnik} />} />
          <Route path="/prijava" element={<Prijava prijavi={prijavi} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
