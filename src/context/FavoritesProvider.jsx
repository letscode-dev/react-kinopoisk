import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react'

import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

const STORAGE_KEY = 'favorites'

const FavoritesContext = createContext(null)

// Всё, что не является массивом (нет значения, битые или чужие данные), считаем пустым списком.
// Из массива берём только объекты с id: элемент null или строка ронял страницы фильма и избранного на el.id
const isFavorite = (el) =>
  el !== null && typeof el === 'object' && el.id != null

const toFavorites = (value) =>
  Array.isArray(value) ? value.filter(isFavorite) : []

const getInitialFavorites = () => toFavorites(getLocalStorage(STORAGE_KEY))

const FavoritesProvider = ({ children }) => {
  // Функция в useState вызывается только при первом рендере
  const [favorites, setFavorites] = useState(getInitialFavorites)

  useEffect(() => {
    setLocalStorage(STORAGE_KEY, favorites)
  }, [favorites])

  const addToFavorite = useCallback((film) => {
    setFavorites((prev) =>
      prev.some((el) => el.id === film.id) ? prev : [...prev, film],
    )
  }, [])

  const removeFromFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((el) => el.id !== id))
  }, [])

  // useMemo — чтобы потребители контекста не перерисовывались без изменения данных
  const value = useMemo(
    () => ({ favorites, addToFavorite, removeFromFavorite }),
    [favorites, addToFavorite, removeFromFavorite],
  )

  return <FavoritesContext value={value}>{children}</FavoritesContext>
}

// Хук в одном файле с компонентом: при правке файла Fast Refresh перезагрузит модуль целиком
// eslint-disable-next-line react-refresh/only-export-components
export const useFavorites = () => {
  const context = useContext(FavoritesContext)

  if (context === null) {
    throw new Error(
      'useFavorites должен использоваться внутри FavoritesProvider',
    )
  }

  return context
}

export default FavoritesProvider
