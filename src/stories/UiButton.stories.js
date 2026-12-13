import { fn } from 'storybook/test'

import UiButton from '../ui-kit/UiButton'

const meta = {
  // Название категории и раздела
  title: 'Ui-Kit/UiButton',

  // Компонент
  component: UiButton,

  // Конфигурация Controls (настраивает, как props отображаются в панели Controls Storybook)
  argTypes: {
    variant: {
      // Варианты Mantine Button
      options: [
        'filled',
        'light',
        'outline',
        'transparent',
        'white',
        'subtle',
        'default',
        'gradient',
      ],
      control: { type: 'radio' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },

  // Задание значений для props
  args: {
    onClick: fn(),
    children: 'Button',
    disabled: false,
  },
}

export default meta

export const Basic = {
  args: {
    variant: 'filled',
  },
}
