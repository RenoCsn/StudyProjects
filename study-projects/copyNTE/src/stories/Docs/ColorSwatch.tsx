import styles from './ColorSwatch.module.css'

type ColorSwatchProps = {
  token: string
}

export function ColorSwatch({ token }: ColorSwatchProps) {
  return (
    <span className={styles.token}>
      <span
        className={styles.swatch}
        style={{ backgroundColor: `var(${token})` }}
        aria-hidden="true"
      />
      <code className={styles.name}>{token}</code>
    </span>
  )
}
