import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { MantineProvider } from '@mantine/core'

import FavoritesProvider from './context/FavoritesProvider'
import { router } from './router'
import { theme } from './styles/theme'

// Стили Mantine лежат в слое @layer mantine, поэтому стили проекта всегда их перекрывают
import '@mantine/core/styles.layer.css'
import '@fontsource/roboto/300.css'
import './styles/styles.css'

const root = document.getElementById('root')
createRoot(root).render(
  <MantineProvider theme={theme}>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </MantineProvider>,
)
