import { MantineProvider } from '@mantine/core'

import { theme } from '../src/styles/theme'

import '@mantine/core/styles.layer.css'

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  // Компоненты Mantine работают только внутри MantineProvider
  decorators: [
    (Story) => (
      <MantineProvider theme={theme}>
        <Story />
      </MantineProvider>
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
