const izgledi = {
  glavno: 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700',
  sporedno: 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100',
  opasno: 'border-red-300 bg-white text-red-600 hover:bg-red-50'
};

// Dugme sa tri izgleda: glavno, sporedno i opasno (za brisanje).
function Dugme({ tekst, klik, vrsta = 'glavno', tip = 'button', malo }) {
  const osnovne = 'cursor-pointer rounded-md border font-sans font-medium';
  const velicina = malo ? 'px-2.5 py-1 text-sm' : 'px-4 py-2';
  const klase = osnovne + ' ' + velicina + ' ' + izgledi[vrsta];

  return (
    <button type={tip} onClick={klik} className={klase}>
      {tekst}
    </button>
  );
}

export default Dugme;
