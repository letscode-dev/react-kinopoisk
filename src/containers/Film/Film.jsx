import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate, useLocation } from 'react-router'

import { Button, Rating } from '@mantine/core'
import {
  ArrowLeftIcon,
  ArrowSquareOutIcon,
  CheckCircleIcon,
  MinusCircleIcon,
} from '@phosphor-icons/react'

import { get as apiGetFilms } from '../../api/actions/films'
import { useFavorites } from '../../context/FavoritesProvider'
import UiLoader from '../../ui-kit/UiLoader'
import {
  checkFilmPoster,
  getFilmName,
  getFilmTitle,
} from '../../utils/films/films'

import styles from './styles.module.css'

const ButtonsElement = (props) => {
  const { data, isFavorites } = props

  const navigate = useNavigate()
  const location = useLocation()
  const { addToFavorite, removeFromFavorite } = useFavorites()

  const onClose = () => {
    // location.key === 'default' — фильм открыт первым в этой вкладке (новая вкладка, прямая ссылка,
    // переход с другого сайта). Тогда navigate(-1) ничего не делал или уводил из приложения,
    // поэтому ведём на список фильмов. После перезагрузки страницы ключ сохраняется в history.state.
    if (location.key === 'default') {
      navigate('/films')
    } else {
      navigate(-1)
    }
  }

  const onFavoritesAddClick = () => {
    addToFavorite({
      id: data.kinopoiskId,
      name: getFilmName(data),
      // Уменьшенная копия постера, как в списке и поиске: карточке в избранном полноразмерный постер не нужен
      poster: data.posterUrlPreview,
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
          leftSection={<CheckCircleIcon weight="duotone" color="green" />}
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
  // Ответ API вместе с id, для которого он получен: { id, film }
  const [result, setResult] = useState(null)

  const params = useParams()

  const { favorites } = useFavorites()

  useEffect(() => {
    // Если id сменился раньше, чем пришёл ответ, ответ на старый id отбрасываем
    let ignore = false

    ;(async () => {
      const film = await apiGetFilms(params.id)
      if (!ignore) {
        setResult({ id: params.id, film })
      }
    })()

    return () => {
      ignore = true
    }
  }, [params.id])

  // Состояние вычисляется из ответа, а не сбрасывается в эффекте (setState в эффекте даёт лишний рендер).
  // При смене фильма (назад/вперёд между двумя фильмами) ответ ещё относится к прошлому id —
  // показываем загрузку, а не прошлый фильм
  const isLoaded = result?.id === params.id
  const data = isLoaded && result.film ? result.film : null
  // При ошибке API (неверный id, сбой сети) getApiResource возвращает false —
  // показываем ошибку, а не бесконечную загрузку
  const isError = isLoaded && !result.film

  // .some() — возвращает true или false, как только найдёт первый подходящий элемент (дальше массив не перебирает)
  const isFavorites = favorites.some((el) => el.id === data?.kinopoiskId)

  if (isError) {
    return (
      <div className="section">
        <title>Фильм не найден</title>
        <h1 className="h1">Не удалось загрузить фильм</h1>
        <p>
          Возможно, фильма с таким адресом нет или сервис временно недоступен.
        </p>
        <Button component={Link} to="/films" variant="default">
          К списку фильмов
        </Button>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="section">
        <title>Загрузка…</title>
        <UiLoader label="Загрузка фильма" />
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
          alt={`Постер фильма «${getFilmName(data)}»`}
          className={styles.img}
        />
        <div className={styles.content}>
          <h2 className={styles.title}>Описание</h2>
          <div>{data.description ? data.description : 'Нет данных'}</div>

          {data.ratingKinopoisk != null && (
            <div className={styles.ratingWrapper}>
              <h2 className={styles.title}>Рейтинг</h2>
              <Rating
                value={data.ratingKinopoisk}
                fractions={2}
                count={10}
                readOnly
                classNames={{ starSymbol: styles.ratingStar }}
              />
            </div>
          )}

          <ButtonsElement data={data} isFavorites={isFavorites} />
        </div>
      </div>
    </div>
  )
}

export default Film
