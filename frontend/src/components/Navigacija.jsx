import { Link } from 'react-router-dom';

// Zaglavlje aplikacije.
function Navigacija() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="text-xl font-bold">
          Site<span className="text-indigo-600">Blocks</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navigacija;
