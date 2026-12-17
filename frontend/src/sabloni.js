// Šablon određuje kako stranica sajta izgleda. Svaki šablon je skup Tailwind klasa
// za delove stranice, a stranica u bazi čuva samo ključ šablona (klasican ili magazin).
// U klasičnom šablonu su objave ispod sadržaja, a u šablonu magazin u bočnoj traci.

export const sabloni = {
  klasican: {
    naziv: 'Klasičan',
    opis: 'jedna kolona',
    omotac: 'mx-auto max-w-3xl rounded-lg border border-stone-200 bg-white px-8 py-10 font-serif',
    zaglavlje: 'mb-8 border-b-2 border-amber-600 pb-6 text-center text-4xl font-bold',
    raspored: 'flex flex-col gap-10',
    sadrzaj: 'flex flex-col gap-5',
    objave: 'border-t border-stone-200 pt-8',
    naslov: 'text-2xl font-bold text-amber-800',
    tekst: 'whitespace-pre-line text-lg leading-relaxed text-stone-700',
    slika: 'w-full rounded-lg',
    post: 'border-l-4 border-amber-600 py-1 pl-4'
  },

  magazin: {
    naziv: 'Magazin',
    opis: 'dve kolone',
    omotac: 'mx-auto max-w-6xl bg-white font-sans shadow',
    zaglavlje:
      'border-b-4 border-sky-500 bg-slate-900 p-8 text-3xl font-black uppercase text-white',
    raspored: 'grid gap-8 p-8 md:grid-cols-3',
    sadrzaj: 'flex flex-col gap-5 md:col-span-2',
    objave: 'self-start border-t-4 border-sky-500 bg-sky-50 p-5',
    naslov: 'border-l-4 border-sky-500 pl-3 text-xl font-extrabold uppercase',
    tekst: 'whitespace-pre-line leading-relaxed text-slate-700',
    slika: 'w-full',
    post: 'border border-sky-100 bg-white p-3'
  }
};

// Opcije za padajuću listu u kojoj administrator bira šablon.
export const opcijeSablona = Object.keys(sabloni).map((kljuc) => ({
  vrednost: kljuc,
  naziv: sabloni[kljuc].naziv + ' (' + sabloni[kljuc].opis + ')'
}));
