import { useState, useEffect } from 'react'

import { Alert } from '@mantine/core'
import { WarningIcon } from '@phosphor-icons/react'

import { getList as apiGetListFilms } from '../../api/actions/films'
import UiCardList from '../../ui-kit/UiCardList'
import UiLoader from '../../ui-kit/UiLoader'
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
  const [status, setStatus] = useState('loading') // loading | success | error

  useEffect(() => {
    ;(async () => {
      const data = await apiGetListFilms(params)

      // Раньше сбой API молча игнорировался и страница оставалась пустой
      if (data) {
        setData(data)
        setStatus('success')
      } else {
        setStatus('error')
      }
    })()
  }, [])

  return (
    <div className="section">
      <title>Список фильмов</title>
      <h1 className="h1">Список новых фильмов</h1>

      {/* Пока идёт запрос, показываем индикатор, а не пустую страницу */}
      {status === 'loading' && <UiLoader label="Загрузка фильмов" />}

      {status === 'error' && (
        <Alert icon={<WarningIcon />} className={styles.alert}>
          Не удалось загрузить список фильмов. Попробуйте обновить страницу.
        </Alert>
      )}

      <UiCardList
        items={data.map((item) => ({
          id: item.kinopoiskId,
          poster: item.posterUrlPreview,
          name: getFilmName(item),
          year: item.year,
        }))}
      />
    </div>
  )
}

export default FilmsList
