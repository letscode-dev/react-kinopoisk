import {
  FilmStripIcon,
  HeartIcon,
  InfoIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'

import UiFeatureCard from './UiFeatureCard'

// Иконку в Controls выбирают по имени, а в компонент передаётся сам компонент иконки
const icons = { FilmStripIcon, MagnifyingGlassIcon, HeartIcon, InfoIcon }

const meta = {
  title: 'Ui-Kit/UiFeatureCard',
  component: UiFeatureCard,
  argTypes: {
    icon: {
      options: Object.keys(icons),
      mapping: icons,
      control: { type: 'select' },
    },
  },
  args: {
    icon: 'FilmStripIcon',
    title: 'Список фильмов',
    text: 'Просматривайте популярные фильмы с высокими рейтингами',
  },
  // Ширина как у карточки в сетке на главной
  decorators: [
    (Story) => (
      <div style={{ width: 285 }}>
        <Story />
      </div>
    ),
  ],
}

export default meta

export const Basic = {
  args: {},
}
