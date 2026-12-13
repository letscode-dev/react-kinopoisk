import { useState, useEffect } from 'react'

import { Alert, TextInput } from '@mantine/core'
import { WarningIcon } from '@phosphor-icons/react'

import { search as apiSearchFilms } from '../../api/actions/films'
import UiCard from '../../ui-kit/UiCard'
import { getFilmName } from '../../utils/films/films'

import styles from './styles.module.css'

const SearchFilms = () => {
  const [data, setData] = useState([])
  const [value, setValue] = useState('')

  useEffect(() => {
    ;(async () => {
      const params = {
        keyword: value,
      }
      const data = await apiSearchFilms(params)
      data && setData(data)
    })()
  }, [value])

  const onChange = (e) => setValue(e.target.value)

  return (
    <div className="section">
      <title>Поиск фильма</title>
      <h1 className="h1">Поиск фильма</h1>

      <TextInput
        className={styles.input}
        placeholder="Введите название фильма"
        aria-label="Название фильма"
        value={value}
        onChange={onChange}
      />

      <div className={styles.wrapper}>
        {data.length !== 0 ? (
          data.map((item) => (
            <UiCard
              key={item.filmId}
              data={{
                id: item.filmId,
                poster: item.posterUrlPreview,
                name: getFilmName(item),
                year: item.year,
              }}
              href={'/film/' + item.filmId}
            />
          ))
        ) : value !== '' ? (
          <Alert icon={<WarningIcon />} className={styles.alert}>
            Не найдено
          </Alert>
        ) : null}
      </div>
    </div>
  )
}

export default SearchFilms
