import { Button } from '@mantine/core'

// TODO: Не используется
const UiButton = (props) => {
  const { children, variant, onClick, disabled = false } = props

  return (
    <Button onClick={onClick} variant={variant} disabled={disabled}>
      {children}
    </Button>
  )
}

export default UiButton
