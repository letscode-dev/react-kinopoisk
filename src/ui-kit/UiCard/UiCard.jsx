import { Link } from 'react-router'

import { checkFilmPoster, getFilmTitle } from '../../utils/films/films'

import styles from './styles.module.css'

const UiCard = (props) => {
  const { data, to } = props

  return (
    <Link to={to} className={styles.item}>
      {/* alt пустой: название уже есть в тексте ссылки, иначе скринридер прочитает его дважды */}
      <img src={checkFilmPoster(data.poster)} alt="" className={styles.img} />
      <div className={styles.name}>{getFilmTitle(data.name, data.year)}</div>
    </Link>
  )
}

export default UiCard
