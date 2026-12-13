import { Link } from 'react-router'

import { checkFilmPoster, getFilmTitle } from '../../utils/films/films'

import styles from './styles.module.css'

// Карточка-ссылка (проп to — как у Link из react-router): открывается кликом, а также в новой вкладке (Cmd/Ctrl+клик, средняя кнопка, контекстное меню)
const UiCard = (props) => {
  const { data, to } = props

  return (
    <Link to={to} className={styles.item}>
      <img
        src={checkFilmPoster(data.poster)}
        alt={data.name || 'Poster'}
        className={styles.img}
      />
      <div className={styles.name}>{getFilmTitle(data.name, data.year)}</div>
    </Link>
  )
}

export default UiCard
