import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8000/api' });

// Pre slanja svakog zahteva dodaje se token prijavljenog korisnika, ako postoji.
api.interceptors.request.use((zahtev) => {
  const token = localStorage.getItem('token');

  if (token) {
    zahtev.headers.Authorization = 'Bearer ' + token;
  }

  return zahtev;
});

// Iz greške izdvaja poruku koju je poslao server, da bi stranica mogla da je prikaže.
export function porukaGreske(err) {
  if (err.response && err.response.data && err.response.data.greska) {
    return err.response.data.greska;
  }

  return 'Server trenutno nije dostupan';
}

export default api;
