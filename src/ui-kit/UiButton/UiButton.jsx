import { Button } from '@mantine/core'

// interface IProps {
//   children: React.ReactNode
//   variant: "text" | "outlined" | "contained"
//   disabled?: boolean
//   onClick: (event: React.SyntheticEvent) => void | null
// }

// API компонента не зависит от UI-библиотеки: свои названия вариантов переводим в варианты Mantine
const VARIANTS = {
  text: 'subtle',
  outlined: 'outline',
  contained: 'filled',
}

const UiButton = (props) => {
  const { children, variant = 'text', onClick, disabled = false } = props

  return (
    <Button onClick={onClick} variant={VARIANTS[variant]} disabled={disabled}>
      {children}
    </Button>
  )
}

export default UiButton
