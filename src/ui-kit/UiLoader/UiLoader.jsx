import { Loader } from '@mantine/core'

// Единый индикатор загрузки для всех страниц.
// role="status" и aria-label — чтобы скринридер сообщил о загрузке (сам Loader из Mantine — просто картинка)
const UiLoader = (props) => {
  const { label = 'Загрузка' } = props

  return <Loader role="status" aria-label={label} />
}

export default UiLoader
