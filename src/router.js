import { createBrowserRouter } from 'react-router'

import App from './containers/App'
import Home from './containers/Home'
import FilmsList from './containers/FilmsList'
import Film from './containers/Film'
import SearchFilms from './containers/SearchFilms'
import Favorites from './containers/Favorites'
import NotFound from './containers/NotFound'
import ErrorPage from './containers/ErrorPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        // Маршрут без пути: ловит ошибки всех страниц и показывает ErrorPage
        // внутри App, поэтому шапка с навигацией остаётся на месте
        ErrorBoundary: ErrorPage,
        children: [
          {
            index: true,
            Component: Home,
          },
          {
            path: 'films',
            Component: FilmsList,
          },
          {
            path: 'search',
            Component: SearchFilms,
          },
          {
            path: 'film/:id',
            Component: Film,
          },
          {
            path: 'favorites',
            Component: Favorites,
          },
          {
            // Любой другой адрес
            path: '*',
            Component: NotFound,
          },
        ],
      },
    ],
  },
])
