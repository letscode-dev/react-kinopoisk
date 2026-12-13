import { Link } from 'react-router'

import { Button } from '@mantine/core'

// Страница для несуществующих адресов (маршрут "*").
// Раньше на любой неизвестный адрес показывался служебный экран React Router «Unexpected Application Error»
const NotFound = () => {
  return (
    <div className="section">
      <title>Страница не найдена</title>
      <h1 className="h1">Страница не найдена</h1>
      <p>Такой страницы нет. Возможно, в адресе опечатка.</p>
      <Button component={Link} to="/" variant="default">
        На главную
      </Button>
    </div>
  )
}

export default NotFound
