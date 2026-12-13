// Все обращения к localStorage обёрнуты в try/catch:
// - битый JSON в хранилище не должен ронять приложение (раньше падал провайдер в корне и страница оставалась пустой);
// - сам доступ к localStorage может бросить ошибку, если хранилище отключено в браузере или переполнено.
// При ошибке чтения возвращается null, а вызывающий код сам решает, какое значение подставить.

export const parseJson = (value) => {
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

export const getLocalStorage = (key) => {
  try {
    return parseJson(localStorage.getItem(key))
  } catch {
    return null
  }
}

export const setLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    // Данные просто не сохранятся между сессиями, приложение продолжит работать
    console.error('Could not save to localStorage', error)
  }
}
