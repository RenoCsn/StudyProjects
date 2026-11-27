import styles from './LayerOverview.module.css'

export type LayerItem = {
  name: string
  detail: string
}

type LayerOverviewProps = {
  title: string
  summary: string
  items: LayerItem[]
  folder: string
}

export function LayerOverview({
  title,
  summary,
  items,
  folder,
}: LayerOverviewProps) {
  return (
    <article className={styles.sheet}>
      <h1>{title}</h1>
      <p className={styles.summary}>{summary}</p>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.name}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.detail}>{item.detail}</span>
          </li>
        ))}
      </ul>
      <p className={styles.folder}>{folder}</p>
    </article>
  )
}
