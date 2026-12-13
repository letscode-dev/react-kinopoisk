import {
  FilmStripIcon,
  HeartIcon,
  InfoIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'

import UiFeatureCard from '../../ui-kit/UiFeatureCard'

import styles from './styles.module.css'

const features = [
  {
    icon: FilmStripIcon,
    title: 'Список фильмов',
    text: 'Просматривайте популярные фильмы с высокими рейтингами',
  },
  {
    icon: MagnifyingGlassIcon,
    title: 'Поиск фильмов',
    text: 'Найдите интересующий вас фильм по названию',
  },
  {
    icon: HeartIcon,
    title: 'Избранное',
    text: 'Сохраняйте понравившиеся фильмы для быстрого доступа',
  },
  {
    icon: InfoIcon,
    title: 'Детальная информация',
    text: 'Узнавайте подробности о каждом фильме',
  },
]

const Home = () => {
  return (
    <div className="section">
      <title>Kinopoisk App</title>

      <div className={styles.hero}>
        <h1 className="h1">Приложение для сервиса Кинопоиск</h1>
        <p className={styles.lead}>
          Добро пожаловать в приложение для работы с базой данных фильмов
          Кинопоиска! Здесь вы можете найти информацию о тысячах фильмов, их
          рейтингах, описаниях и многом другом.
        </p>
      </div>

      <h2 className="h2">Возможности приложения</h2>
      <ul className={styles.features}>
        {features.map((feature) => (
          <li key={feature.title}>
            <UiFeatureCard {...feature} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
