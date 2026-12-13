import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { MantineProvider } from '@mantine/core'

import FavoritesProvider from './context/FavoritesProvider'
import { router } from './router'
import { theme } from './styles/theme'

// Стили Mantine лежат в слое @layer mantine, поэтому стили проекта всегда их перекрывают
import '@mantine/core/styles.layer.css'
// Начертания, которые реально используются: 400 — обычный текст, 500 — заголовки,
// 600 — кнопки Mantine и подписи карточек.
// Без нужного файла браузер подставляет ближайший и рисует жирность искусственно
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/600.css'
import './styles/styles.css'

const root = document.getElementById('root')
createRoot(root).render(
  <MantineProvider theme={theme}>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </MantineProvider>,
)
