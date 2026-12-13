import UiCardList from './UiCardList'

const items = [
  {
    id: 5003510,
    poster: 'https://kinopoiskapiunofficial.tech/images/posters/kp/5003510.jpg',
    name: 'F1',
    year: 2025,
  },
  {
    id: 301,
    poster:
      'https://kinopoiskapiunofficial.tech/images/posters/kp_small/301.jpg',
    name: 'Матрица',
    year: 1999,
  },
  {
    // Без постера и года: карточка показывает заглушку и только название
    id: 1,
    poster: null,
    name: 'Без постера',
    year: null,
  },
]

const meta = {
  title: 'Ui-Kit/UiCardList',
  component: UiCardList,
  argTypes: {},
  args: {
    items,
  },
}

export default meta

export const Basic = {
  args: {},
}
