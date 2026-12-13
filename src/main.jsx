import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { StyledEngineProvider } from '@mui/material/styles'

import FavoritesProvider from './context/FavoritesProvider'
import { router } from './router'

import '@fontsource/roboto/300.css'
import './styles/styles.css'

const root = document.getElementById('root')
createRoot(root).render(
  <StyledEngineProvider injectFirst>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </StyledEngineProvider>,
)
