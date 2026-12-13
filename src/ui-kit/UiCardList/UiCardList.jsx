import UiCard from '../UiCard'

import styles from './styles.module.css'

// Сетка карточек фильмов. Каждая карточка — ссылка на страницу фильма.
// items — массив { id, poster, name, year }: данные API страница приводит к этому виду сама,
// потому что id в разных методах называется по-разному (kinopoiskId или filmId)
const UiCardList = (props) => {
  const { items } = props

  return (
    <div className={styles.wrapper}>
      {items.map((item) => (
        <UiCard key={item.id} data={item} to={'/film/' + item.id} />
      ))}
    </div>
  )
}

export default UiCardList
