import placeholder from './img/placeholder.svg'

export const checkFilmPoster = (url) => {
  const pos = url.lastIndexOf('no-poster')

  if (pos !== -1) {
    return placeholder
  }

  return url
}

// nameRu есть не у всех фильмов. Поиск (API v2.1) отдаёт запасное название в nameEn,
// а фильм и список фильмов (API v2.2) — в nameOriginal (nameEn там часто null)
export const getFilmName = (film) =>
  film.nameRu || film.nameEn || film.nameOriginal || 'Без названия'

// Года может не быть: API отдаёт null, а поиск (v2.1) — строку "null". Тогда показываем только название
export const getFilmTitle = (name, year) =>
  year && year !== 'null' ? `${name} (${year})` : name
