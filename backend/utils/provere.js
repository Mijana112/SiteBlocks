// Vraća true ako je vrednost neprazan tekst koji nije duži od zadatog broja znakova.
function jeTekst(vrednost, najviseZnakova) {
  if (typeof vrednost !== 'string') {
    return false;
  }

  return vrednost.trim() !== '' && vrednost.length <= najviseZnakova;
}

module.exports = { jeTekst };
