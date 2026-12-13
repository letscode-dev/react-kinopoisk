import { getApiResource } from '../utils'

// TODO: Не используется, только для примера
export const getList = async () => {
  const data = await getApiResource(
    'https://jsonplaceholder.typicode.com/users',
  )

  return data
}
