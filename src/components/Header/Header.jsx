import cn from 'classnames'
import { Link, NavLink } from 'react-router'

import { Indicator } from '@mantine/core'
import { FilmSlateIcon } from '@phosphor-icons/react'

import { useFavorites } from '../../context/FavoritesProvider'

import styles from './styles.module.css'

const Header = () => {
  const { favorites } = useFavorites()

  const setActiveClass = (statuses) => {
    return statuses.isActive ? cn(styles.link, styles.linkActive) : styles.link
  }

  // <header> и <nav> вместо div: скринридеры находят шапку и меню как отдельные области страницы
  return (
    <header className={styles.wrapper}>
      <nav
        className={cn('container', styles.container)}
        aria-label="Главное меню"
      >
        {/* Логотип — ссылка на главную. Link, а не NavLink: подсветка активного пункта ему не нужна.
            Текста в ссылке нет, поэтому подпись для скринридера задана через aria-label */}
        <Link to="/" className={styles.logo} aria-label="На главную">
          <FilmSlateIcon weight="fill" aria-hidden="true" />
        </Link>
        <NavLink to="/films" className={setActiveClass}>
          Список фильмов
        </NavLink>
        <NavLink to="/search" className={setActiveClass}>
          Поиск фильма
        </NavLink>

        <Indicator
          label={favorites.length}
          size={18}
          showZero={false}
          offset={{ x: 4, y: 4 }}
        >
          <NavLink to="/favorites" className={setActiveClass}>
            Избранное
          </NavLink>
        </Indicator>
      </nav>
    </header>
  )
}

export default Header
