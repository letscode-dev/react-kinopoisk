import UiCard from '../../ui-kit/UiCard'
import { useFavorites } from '../../context/FavoritesProvider'

import styles from './styles.module.css'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <div className="section">
      <title>Избранное</title>
      <h1 className="h1">Избранное</h1>

      <div className={styles.wrapper}>
        {favorites.length !== 0 ? (
          favorites.map((item) => (
            <UiCard
              key={item.id}
              data={{
                id: item.id,
                poster: item.poster,
                name: item.name,
                year: item.year,
              }}
              to={'/film/' + item.id}
            />
          ))
        ) : (
          <h4>В избранном нет фильмов</h4>
        )}
      </div>
    </div>
  )
}

export default Favorites
