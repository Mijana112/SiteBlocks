import { sabloni } from '../sabloni';
import Blok from './Blok';

// Stranica sajta prikazana po svom šablonu. Koristi se na sajtu i kao pregled u uređivaču.
// Ono što se napiše između oznaka komponente (children) prikazuje se na mestu za objave.
function PrikazStranice({ stranica, children }) {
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

        <aside className={izgled.objave}>{children}</aside>
      </div>
    </article>
  );
}

export default PrikazStranice;
