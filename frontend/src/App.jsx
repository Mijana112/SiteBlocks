import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import api from './api';
import Navigacija from './components/Navigacija';
import SamoAdmin from './components/SamoAdmin';
import Sajt from './views/Sajt';
import Prijava from './views/Prijava';
import Administracija from './views/Administracija';
import Uredjivac from './views/Uredjivac';

function App() {
  // prijavljeni korisnik se čuva u pregledaču, da prijava ostane i posle osvežavanja stranice
  const [korisnik, setKorisnik] = useState(() => JSON.parse(localStorage.getItem('korisnik')));
  const [meni, setMeni] = useState([]);
  const navigate = useNavigate();

  // Meni sajta se čita iz baze. Administracija poziva ovu funkciju posle svake izmene.
  async function ucitajMeni() {
    try {
      const odgovor = await api.get('/meni');
      setMeni(odgovor.data);
    } catch (err) {
      setMeni([]);
    }
  }

  useEffect(() => {
    ucitajMeni();
  }, []);

  function prijavi(podaci) {
    localStorage.setItem('token', podaci.token);
    localStorage.setItem('korisnik', JSON.stringify(podaci.korisnik));
    setKorisnik(podaci.korisnik);
    // administrator posle prijave ide u administraciju, a ostali na sajt
    navigate(podaci.korisnik.uloga === 'admin' ? '/admin' : '/');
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
      <Navigacija korisnik={korisnik} meni={meni} odjavi={odjavi} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Sajt korisnik={korisnik} />} />
          <Route path="/stranica/:id" element={<Sajt korisnik={korisnik} />} />
          <Route path="/prijava" element={<Prijava prijavi={prijavi} />} />
          <Route
            path="/admin"
            element={
              <SamoAdmin korisnik={korisnik}>
                <Administracija meni={meni} ucitajMeni={ucitajMeni} />
              </SamoAdmin>
            }
          />
          <Route
            path="/admin/stranice/:id"
            element={
              <SamoAdmin korisnik={korisnik}>
                <Uredjivac />
              </SamoAdmin>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
