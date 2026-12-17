// Polje forme sa nazivom iznad i porukom o grešci ispod.
// Kada dobije opcije, prikazuje padajuću listu, a kada dobije broj redova, veće polje za tekst.
function Polje({ naziv, vrednost, promena, tip = 'text', opcije, redovi, primer, greska }) {
  const okvir = greska ? 'border-red-500' : 'border-slate-300';
  const klase =
    'w-full rounded-md border bg-white px-3 py-2 font-sans text-slate-800 ' +
    'focus:outline-2 focus:outline-indigo-500 ' +
    okvir;

  function promenjeno(e) {
    promena(e.target.value);
  }

  let unos = (
    <input
      type={tip}
      value={vrednost}
      placeholder={primer}
      onChange={promenjeno}
      className={klase}
    />
  );

  if (opcije) {
    unos = (
      <select value={vrednost} onChange={promenjeno} className={klase}>
        {opcije.map((opcija) => (
          <option key={opcija.vrednost} value={opcija.vrednost}>
            {opcija.naziv}
          </option>
        ))}
      </select>
    );
  }

  if (redovi) {
    unos = (
      <textarea
        rows={redovi}
        value={vrednost}
        placeholder={primer}
        onChange={promenjeno}
        className={klase}
      />
    );
  }

  return (
    <label className="block font-sans">
      <span className="mb-1 block text-sm font-medium text-slate-600">{naziv}</span>
      {unos}
      {greska && <span className="mt-1 block text-sm text-red-600">{greska}</span>}
    </label>
  );
}

export default Polje;
