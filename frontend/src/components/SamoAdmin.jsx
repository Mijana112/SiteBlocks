import { Navigate } from 'react-router-dom';

// Deo aplikacije koji vidi samo administrator.
// Neprijavljen posetilac se šalje na prijavu, a ostali korisnici na početnu stranicu sajta.
function SamoAdmin({ korisnik, children }) {
  if (!korisnik) {
    return <Navigate to="/prijava" />;
  }

  if (korisnik.uloga !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
}

export default SamoAdmin;
