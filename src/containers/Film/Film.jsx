import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'

import Button from '@mui/material/Button'
import Rating from '@mui/material/Rating'

import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

import { get as apiGetFilms } from '../../api/actions/films'
import { useFavorites } from '../../context/FavoritesProvider'
import { checkFilmPoster } from '../../utils/films/films'

import styles from './styles.module.css'

const ButtonsElement = (props) => {
  const { data, setData, isFavorites } = props

  const navigate = useNavigate()
  const { addToFavorite, removeFromFavorite } = useFavorites()

  const buttonProps = {
    variant: 'outlined',
    size: 'small',
    className: styles.button,
  }

  const onClose = () => {
    navigate(-1)
    setData(null)
  }

  const onFavoritesAddClick = () => {
    addToFavorite({
      id: data.kinopoiskId,
      name: data.nameRu,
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
        onClick={onClose}
        startIcon={<ArrowBackIcon sx={{ color: '#0004ff' }} />}
        {...buttonProps}
      >
        Назад
      </Button>

      {isFavorites ? (
        <Button
          onClick={onFavoritesRemoveClick}
          startIcon={<RemoveCircleIcon sx={{ color: '#d84848' }} />}
          {...buttonProps}
        >
          Удалить из избранного
        </Button>
      ) : (
        <Button
          onClick={onFavoritesAddClick}
          startIcon={<CheckCircleIcon sx={{ color: '#07b50a' }} />}
          {...buttonProps}
        >
          Добавить в избранное
        </Button>
      )}

      <Button
        startIcon={<OpenInNewIcon sx={{ color: '#0004ff' }} />}
        href={data.webUrl}
        target="_blank"
        {...buttonProps}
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
        <div>Загрузка данных о фильме</div>
      </div>
    )
  }

  return (
    <div className="section">
      <h1 className="h1">
        {data.nameRu} ({data.year})
      </h1>
      <div className={styles.wrapper}>
        <img
          src={checkFilmPoster(data.posterUrl)}
          alt="Poster"
          className={styles.img}
        />
        <div className={styles.content}>
          <h3 className={styles.title}>Описание</h3>
          <div>{data.description ? data.description : 'Нет данных'}</div>

          <div className={styles.ratingWrapper}>
            <h3 className={styles.title}>Рейтинг</h3>
            <Rating
              defaultValue={data.ratingKinopoisk}
              precision={0.5}
              max={10}
              readOnly
            />
          </div>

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
