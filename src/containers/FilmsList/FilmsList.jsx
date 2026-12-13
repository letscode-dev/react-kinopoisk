import { useState, useEffect } from 'react'

import { getList as apiGetListFilms } from '../../api/actions/films'
import UiCard from '../../ui-kit/UiCard'
import { getFilmName } from '../../utils/films/films'

import styles from './styles.module.css'

const params = {
  countries: 1,
  genres: 11,
  order: 'RATING',
  type: 'FILM',
  yearFrom: '2020',
}

const FilmsList = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    ;(async () => {
      const data = await apiGetListFilms(params)
      data && setData(data)
    })()
  }, [])

  return (
    <div className="section">
      <title>Список фильмов</title>
      <h1 className="h1">Список новых фильмов</h1>
      <div className={styles.wrapper}>
        {data.length !== 0 &&
          data.map((item) => (
            <UiCard
              key={item.kinopoiskId}
              data={{
                id: item.kinopoiskId,
                poster: item.posterUrlPreview,
                name: getFilmName(item),
                year: item.year,
              }}
              href={'/film/' + item.kinopoiskId}
            />
          ))}
      </div>
    </div>
  )
}

export default FilmsList
