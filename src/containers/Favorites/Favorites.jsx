import UiCardList from '../../ui-kit/UiCardList'
import { useFavorites } from '../../context/FavoritesProvider'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <div className="section">
      <title>Избранное</title>
      <h1 className="h1">Избранное</h1>

      {favorites.length !== 0 ? (
        // Избранное уже хранится в виде { id, poster, name, year }
        <UiCardList items={favorites} />
      ) : (
        // Обычный текст, а не заголовок: под ним нет раздела, который он бы озаглавливал
        <p>В избранном нет фильмов</p>
      )}
    </div>
  )
}

export default Favorites
