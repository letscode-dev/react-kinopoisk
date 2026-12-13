import { MemoryRouter } from 'react-router'
import { MantineProvider } from '@mantine/core'

import { theme } from '../src/styles/theme'

import '@mantine/core/styles.layer.css'
// Тот же шрифт и глобальные стили, что и в приложении (src/main.jsx)
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/600.css'
import '../src/styles/styles.css'

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  // Компоненты Mantine работают только внутри MantineProvider,
  // а ссылки react-router (например, UiCard) — только внутри роутера
  decorators: [
    (Story) => (
      <MemoryRouter>
        <MantineProvider theme={theme}>
          <Story />
        </MantineProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
