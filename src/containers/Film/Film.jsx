import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'

import { Button, Rating } from '@mantine/core'
import {
  ArrowLeftIcon,
  ArrowSquareOutIcon,
  CheckCircleIcon,
  MinusCircleIcon,
} from '@phosphor-icons/react'

import { get as apiGetFilms } from '../../api/actions/films'
import { useFavorites } from '../../context/FavoritesProvider'
import {
  checkFilmPoster,
  getFilmName,
  getFilmTitle,
} from '../../utils/films/films'

import styles from './styles.module.css'

const ButtonsElement = (props) => {
  const { data, setData, isFavorites } = props

  const navigate = useNavigate()
  const { addToFavorite, removeFromFavorite } = useFavorites()

  const onClose = () => {
    navigate(-1)
    setData(null)
  }

  const onFavoritesAddClick = () => {
    addToFavorite({
      id: data.kinopoiskId,
      name: getFilmName(data),
      poster: data.posterUrl,
      year: data.year,
    })
  }

  const onFavoritesRemoveClick = () => {
    removeFromFavorite(data.kinopoiskId)
  }

  return (
    <div className={styles.buttonsWrapper}>
      <Button
        variant="default"
        onClick={onClose}
        leftSection={<ArrowLeftIcon />}
      >
        Назад
      </Button>

      {isFavorites ? (
        <Button
          variant="default"
          onClick={onFavoritesRemoveClick}
          leftSection={<MinusCircleIcon weight="duotone" color="red" />}
        >
          Удалить из избранного
        </Button>
      ) : (
        <Button
          variant="default"
          onClick={onFavoritesAddClick}
          leftSection={<CheckCircleIcon weight="fill" />}
        >
          Добавить в избранное
        </Button>
      )}

      <Button
        variant="default"
        component="a"
        leftSection={<ArrowSquareOutIcon />}
        href={data.webUrl}
        target="_blank"
      >
        Ссылка на Кинопоиск
      </Button>
    </div>
  )
}

const Film = () => {
  const [data, setData] = useState(null)

  const params = useParams()

  const { favorites } = useFavorites()

  // .some() — возвращает true или false, как только найдёт первый подходящий элемент (дальше массив не перебирает)
  const isFavorites = favorites.some((el) => el.id === data?.kinopoiskId)

  useEffect(() => {
    ;(async () => {
      const data = await apiGetFilms(params.id)
      setData(data)
    })()
  }, [params.id])

  if (!data) {
    return (
      <div className="section">
        <title>Загрузка…</title>
        <div>Загрузка данных о фильме</div>
      </div>
    )
  }

  const title = getFilmTitle(getFilmName(data), data.year)

  return (
    <div className="section">
      {/* React 19 сам переносит <title> в <head> документа */}
      <title>{title}</title>
      <h1 className="h1">{title}</h1>
      <div className={styles.wrapper}>
        <img
          src={checkFilmPoster(data.posterUrl)}
          alt="Poster"
          className={styles.img}
        />
        <div className={styles.content}>
          <h3 className={styles.title}>Описание</h3>
          <div>{data.description ? data.description : 'Нет данных'}</div>

          {data.ratingKinopoisk != null && (
            <div className={styles.ratingWrapper}>
              <h3 className={styles.title}>Рейтинг</h3>
              <Rating
                value={data.ratingKinopoisk}
                fractions={2}
                count={10}
                readOnly
                classNames={{ starSymbol: styles.ratingStar }}
              />
            </div>
          )}

          <ButtonsElement
            data={data}
            setData={setData}
            isFavorites={isFavorites}
          />
        </div>
      </div>
    </div>
  )
}

export default Film
