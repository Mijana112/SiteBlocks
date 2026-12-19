const bcrypt = require('bcryptjs');

// Početni podaci: nalozi za sve tri uloge i mali sajt planinarskog društva,
// da aplikacija ima šta da prikaže odmah posle pokretanja.

const korisnici = [
  { id: 1, ime: 'Vesna Jovanović', email: 'admin@siteblocks.rs', lozinka: 'admin123', uloga: 'admin' },
  { id: 2, ime: 'Nemanja Pavlović', email: 'nemanja@siteblocks.rs', lozinka: 'urednik123', uloga: 'urednik' },
  { id: 3, ime: 'Milica Stanković', email: 'milica@gmail.com', lozinka: 'korisnik123', uloga: 'korisnik' },
  { id: 4, ime: 'Stefan Đorđević', email: 'stefan@gmail.com', lozinka: 'korisnik123', uloga: 'korisnik' }
];

const stranice = [
  { id: 1, naslov: 'Planinarsko društvo Vidik', sablon: 'magazin', pocetna: true },
  { id: 2, naslov: 'O društvu', sablon: 'klasican', pocetna: false },
  { id: 3, naslov: 'Izleti', sablon: 'klasican', pocetna: false }
];

// Blokovi su navedeni onim redom kojim se prikazuju na stranici.
const blokovi = [
  { stranicaId: 1, tip: 'slika', sadrzaj: '/slike/planina.svg' },
  { stranicaId: 1, tip: 'naslov', sadrzaj: 'Dobro došli' },
  {
    stranicaId: 1,
    tip: 'tekst',
    sadrzaj:
      'Planinarsko društvo Vidik okuplja ljubitelje prirode iz Beograda i okoline. ' +
      'Svakog vikenda organizujemo izlete za početnike i iskusne planinare, ' +
      'a tokom godine i višednevne ture po planinama Srbije i regiona.'
  },
  { stranicaId: 1, tip: 'naslov', sadrzaj: 'Sledeći izlet' },
  {
    stranicaId: 1,
    tip: 'tekst',
    sadrzaj:
      'U subotu, 19. decembra, idemo na Rtanj. Polazak je u 6 časova sa parkinga kod Sava centra, ' +
      'a povratak se očekuje oko 20 časova. Staza je duga 12 kilometara i srednje je težine.\n' +
      'Prijave primamo do četvrtka, na sastanku društva ili objavom na stranici Izleti.'
  },

  { stranicaId: 2, tip: 'naslov', sadrzaj: 'Ko smo mi' },
  {
    stranicaId: 2,
    tip: 'tekst',
    sadrzaj:
      'Društvo je osnovano 1998. godine i danas ima više od 200 članova. ' +
      'Vodiči društva su prošli obuku Planinarskog saveza, a izlete prilagođavamo ' +
      'tako da u njima mogu da uživaju i oni koji prvi put izlaze na stazu.'
  },
  { stranicaId: 2, tip: 'slika', sadrzaj: '/slike/dom.svg' },
  { stranicaId: 2, tip: 'naslov', sadrzaj: 'Kako da se učlanite' },
  {
    stranicaId: 2,
    tip: 'tekst',
    sadrzaj:
      'Sastanci se održavaju svakog četvrtka u 19 časova u prostorijama društva, Ulica lipa 12. ' +
      'Godišnja članarina je 2.000 dinara, a za učenike i studente 1.000 dinara. ' +
      'Na prvi izlet možete da pođete i pre učlanjenja.'
  },

  { stranicaId: 3, tip: 'naslov', sadrzaj: 'Plan izleta za zimu' },
  {
    stranicaId: 3,
    tip: 'tekst',
    sadrzaj:
      '19. decembar: Rtanj, uspon na Šiljak\n' +
      '9. januar: Avala, novogodišnja šetnja\n' +
      '23. januar: Divčibare, zimski uspon na Kraljev sto\n' +
      '6. februar: Fruška gora, staza do Stražilova'
  },
  { stranicaId: 3, tip: 'slika', sadrzaj: '/slike/staza.svg' },
  {
    stranicaId: 3,
    tip: 'tekst',
    sadrzaj:
      'Posle svakog izleta učesnici u objavama ostavljaju utiske i korisne napomene ' +
      'za one koji istom stazom idu sledeći put.'
  }
];

const postovi = [
  {
    stranicaId: 3,
    autorId: 3,
    datum: '2026-11-30T18:20:00',
    naslov: 'Utisci sa Kosmaja',
    tekst:
      'Prvi put sam išla sa društvom i sve je bilo odlično organizovano. ' +
      'Staza je laka, a pogled sa vidikovca vredi ranog ustajanja.'
  },
  {
    stranicaId: 3,
    autorId: 4,
    datum: '2026-12-07T21:05:00',
    naslov: 'Rudnik: napomena za stazu',
    tekst:
      'Deo staze od Velikog Šturca ka domu je posle kiše veoma klizav. ' +
      'Ko ide sledeći put, neka obavezno ponese štapove.'
  },
  {
    stranicaId: 1,
    autorId: 1,
    datum: '2026-12-10T09:30:00',
    naslov: 'Nova oprema za iznajmljivanje',
    tekst:
      'Društvo je nabavilo deset pari krplji i šest pari štapova. ' +
      'Članovi opremu mogu da rezervišu na sastanku pre izleta.'
  },
  {
    stranicaId: 3,
    autorId: 3,
    datum: '2026-12-13T16:45:00',
    naslov: 'Tražim prevoz za Rtanj',
    tekst: 'Ako neko ide kolima iz pravca Novog Beograda i ima jedno slobodno mesto, javite se.'
  },
  {
    stranicaId: 1,
    autorId: 2,
    datum: '2026-12-14T12:00:00',
    naslov: 'Promena termina sastanka',
    tekst: 'Sastanak u četvrtak, 17. decembra, počinje u 20 časova umesto u 19, zbog radova u prostorijama.'
  }
];

const stavkeMenija = [
  { naziv: 'Početna', redosled: 1, stranicaId: 1 },
  { naziv: 'O društvu', redosled: 2, stranicaId: 2 },
  { naziv: 'Izleti', redosled: 3, stranicaId: 3 }
];

module.exports = {
  async up(queryInterface) {
    const sada = new Date();

    await queryInterface.bulkInsert(
      'korisnici',
      korisnici.map((korisnik) => ({
        ...korisnik,
        lozinka: bcrypt.hashSync(korisnik.lozinka, 10),
        createdAt: sada,
        updatedAt: sada
      }))
    );

    await queryInterface.bulkInsert(
      'stranice',
      stranice.map((stranica) => ({ ...stranica, createdAt: sada, updatedAt: sada }))
    );

    // redni broj bloka se računa posebno za svaku stranicu
    const brojBlokova = {};
    await queryInterface.bulkInsert(
      'blokovi',
      blokovi.map((blok) => {
        brojBlokova[blok.stranicaId] = (brojBlokova[blok.stranicaId] || 0) + 1;
        return { ...blok, redosled: brojBlokova[blok.stranicaId], createdAt: sada, updatedAt: sada };
      })
    );

    await queryInterface.bulkInsert(
      'postovi',
      postovi.map((post) => ({
        naslov: post.naslov,
        tekst: post.tekst,
        stranicaId: post.stranicaId,
        autorId: post.autorId,
        createdAt: new Date(post.datum),
        updatedAt: new Date(post.datum)
      }))
    );

    await queryInterface.bulkInsert(
      'stavke_menija',
      stavkeMenija.map((stavka) => ({ ...stavka, createdAt: sada, updatedAt: sada }))
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('stavke_menija', null, {});
    await queryInterface.bulkDelete('postovi', null, {});
    await queryInterface.bulkDelete('blokovi', null, {});
    await queryInterface.bulkDelete('stranice', null, {});
    await queryInterface.bulkDelete('korisnici', null, {});
  }
};
