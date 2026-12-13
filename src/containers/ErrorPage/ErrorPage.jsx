import { Link } from 'react-router'

import { Button } from '@mantine/core'

// Показывается вместо страницы, если при её отрисовке произошла ошибка (ErrorBoundary в router.js).
// Сама ошибка выводится в консоль React'ом
const ErrorPage = () => {
  return (
    <div className="section">
      <title>Ошибка</title>
      <h1 className="h1">Что-то пошло не так</h1>
      <p>Попробуйте обновить страницу или вернуться на главную.</p>
      <Button component={Link} to="/" variant="default">
        На главную
      </Button>
    </div>
  )
}

export default ErrorPage
