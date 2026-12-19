import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'

import { Alert, TextInput } from '@mantine/core'
import { useDebouncedValue } from '@mantine/hooks'
import { WarningIcon } from '@phosphor-icons/react'

import { search as apiSearchFilms } from '../../api/actions/films'
import UiCardList from '../../ui-kit/UiCardList'
import UiLoader from '../../ui-kit/UiLoader'
import { getFilmName } from '../../utils/films/films'

import styles from './styles.module.css'

// Задержка перед запросом: запрос уходит, когда пользователь перестал печатать
const SEARCH_DELAY = 500

const SearchFilms = () => {
  // Запрос хранится в адресе (/search?q=...), а не в состоянии компонента:
  // при возврате со страницы фильма поле и результаты восстанавливаются, ссылкой на поиск можно поделиться
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  // Раньше запрос уходил на каждую нажатую клавишу и расходовал лимит API.
  // При открытии страницы значение берётся сразу, без задержки
  const [keyword] = useDebouncedValue(query.trim(), SEARCH_DELAY)

  // Ответ API вместе с запросом, для которого он получен: { keyword, films }
  const [result, setResult] = useState(null)

  useEffect(() => {
    // Пустой запрос не отправляем: API всё равно ничего не найдёт
    if (!keyword) return

    // Защита от гонки: если пользователь изменил запрос, пока шёл старый, ответ на старый
    // отбрасываем — иначе он мог прийти позже и перезаписать результаты нового
    let ignore = false
    ;(async () => {
      const films = await apiSearchFilms({ keyword })
      if (!ignore) {
        setResult({ keyword, films })
      }
    })()

    return () => {
      ignore = true
    }
  }, [keyword])

  // Статус вычисляется из ответа, а не хранится отдельно: так не нужен setState в эффекте
  const getStatus = () => {
    if (!query.trim()) return 'idle'
    // Пользователь ещё печатает или ответ на текущий запрос не пришёл
    if (query.trim() !== keyword || result?.keyword !== keyword) {
      return 'loading'
    }
    // search возвращает false, если запрос не удался
    return result.films ? 'success' : 'error'
  }
  const status = getStatus() // idle | loading | success | error

  // Результаты показываем только для текущего запроса: при ошибке или новом запросе старые не висят
  const data = status === 'success' ? result.films : []

  const onChange = (e) => {
    const value = e.target.value
    // replace: не создаём запись в истории браузера на каждую букву.
    // flushSync: роутер по умолчанию обновляет адрес в startTransition, и управляемое поле
    // получало новое значение с опозданием — курсор прыгал в конец, при быстром наборе терялись буквы
    setSearchParams(value ? { q: value } : {}, {
      replace: true,
      flushSync: true,
    })
  }

  return (
    <div className="section">
      <title>Поиск фильма</title>
      <h1 className="h1">Поиск фильма</h1>

      <TextInput
        className={styles.input}
        placeholder="Введите название фильма"
        aria-label="Название фильма"
        value={query}
        onChange={onChange}
      />

      {/* Индикатор с первой нажатой клавиши: раньше до ответа страница оставалась пустой */}
      {status === 'loading' && <UiLoader label="Поиск фильмов" />}

      <UiCardList
        items={data.map((item) => ({
          id: item.filmId,
          poster: item.posterUrlPreview,
          name: getFilmName(item),
          year: item.year,
        }))}
      />

      {/* «Не найдено» — только когда ответ пришёл и он пустой (раньше мелькало, пока шёл запрос) */}
      {status === 'success' && data.length === 0 && (
        <Alert icon={<WarningIcon />} className={styles.alert}>
          Не найдено
        </Alert>
      )}

      {status === 'error' && (
        <Alert icon={<WarningIcon />} className={styles.alert}>
          Не удалось выполнить поиск. Попробуйте ещё раз.
        </Alert>
      )}
    </div>
  )
}

export default SearchFilms
