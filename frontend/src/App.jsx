import { Routes, Route } from 'react-router-dom';
import Navigacija from './components/Navigacija';

function App() {
  return (
    <>
      <Navigacija />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<p className="text-slate-500">Sajt još nema stranica.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
