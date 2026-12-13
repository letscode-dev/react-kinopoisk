import styles from './styles.module.css'

// Карточка с иконкой, заголовком и описанием (например, возможность приложения на главной).
// icon — компонент иконки, например FilmStripIcon из @phosphor-icons/react
const UiFeatureCard = (props) => {
  const { icon: Icon, title, text } = props

  return (
    <div className={styles.wrapper}>
      {/* Иконка декоративная: смысл передаёт заголовок карточки */}
      <span className={styles.icon} aria-hidden="true">
        <Icon />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
    </div>
  )
}

export default UiFeatureCard
