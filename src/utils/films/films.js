import placeholder from './img/placeholder.svg'

// Заглушка, если постера нет: API отдаёт ссылку на no-poster или вообще не присылает поле
// (без проверки !url вызов url.lastIndexOf на null/undefined ронял компонент)
export const checkFilmPoster = (url) => {
  if (!url || url.includes('no-poster')) {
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
