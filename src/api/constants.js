const API_KEY = import.meta.env.VITE_API_KEY

// Заканчивается на "/", поэтому пути в api/actions пишутся без ведущего "/" (иначе получается "api//v2.2/...")
export const API_BASIC_URL = 'https://kinopoiskapiunofficial.tech/api/'
export const API_HEADERS = {
  'X-API-KEY': API_KEY,
  'Content-Type': 'application/json',
}
