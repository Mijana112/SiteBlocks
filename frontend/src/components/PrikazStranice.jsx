import { sabloni } from '../sabloni';
import Blok from './Blok';

// Stranica sajta prikazana po svom šablonu.
function PrikazStranice({ stranica }) {
  const izgled = sabloni[stranica.sablon];

  return (
    <article className={izgled.omotac}>
      <h1 className={izgled.zaglavlje}>{stranica.naslov}</h1>

      <div className={izgled.raspored}>
        <section className={izgled.sadrzaj}>
          {stranica.blokovi.length === 0 && (
            <p className="font-sans text-slate-400">Stranica još nema sadržaj.</p>
          )}

          {stranica.blokovi.map((blok) => (
            <Blok key={blok.id} blok={blok} izgled={izgled} />
          ))}
        </section>
      </div>
    </article>
  );
}

export default PrikazStranice;
