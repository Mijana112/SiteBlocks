import { Link, NavLink } from 'react-router-dom';
import Dugme from './Dugme';

const naziviUloga = {
  admin: 'Administrator',
  urednik: 'Urednik',
  korisnik: 'Korisnik'
};

// Veza ka stranici koja je trenutno otvorena je istaknuta bojom.
function klaseVeze({ isActive }) {
  return isActive ? 'font-semibold text-indigo-600' : 'text-slate-600 hover:text-slate-900';
}

// Zaglavlje aplikacije. Stavke menija dolaze iz baze, a uređuje ih administrator.
function Navigacija({ korisnik, meni, odjavi }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="text-xl font-bold">
          Site<span className="text-indigo-600">Blocks</span>
        </Link>

        <div className="flex flex-1 flex-wrap gap-x-5 gap-y-1">
          {meni.map((stavka) => (
            <NavLink
              key={stavka.id}
              to={stavka.stranica.pocetna ? '/' : '/stranica/' + stavka.stranicaId}
              end
              className={klaseVeze}
            >
              {stavka.naziv}
            </NavLink>
          ))}

          {korisnik && korisnik.uloga === 'admin' && (
            <NavLink to="/admin" className={klaseVeze}>
              Administracija
            </NavLink>
          )}
        </div>

        {korisnik ? (
          <div className="flex items-center gap-3">
            <div className="text-right text-sm leading-tight">
              <div className="font-semibold">{korisnik.ime}</div>
              <div className="text-slate-500">{naziviUloga[korisnik.uloga]}</div>
            </div>
            <Dugme tekst="Odjava" vrsta="sporedno" malo klik={odjavi} />
          </div>
        ) : (
          <Link to="/prijava" className="font-medium text-indigo-600 hover:underline">
            Prijava
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Navigacija;
