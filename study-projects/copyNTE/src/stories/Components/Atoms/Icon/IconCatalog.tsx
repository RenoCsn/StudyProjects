import { IconComponent } from '../../../../Components/Atoms/Icon/index'
import { iconNames } from '../../../../Components/Atoms/Icon/icons'
import { TypographyComponent } from '../../../../Components/Atoms/Typography/index'

import styles from './IconCatalog.module.css'

export function IconCatalog() {
  return (
    <section className={styles.catalog}>
      <TypographyComponent variant="h6" color="text-strong">
        All icons
      </TypographyComponent>
      <ul className={styles.list} aria-label="All icons">
        {iconNames.map((name) => (
          <li key={name} className={styles.item}>
            <IconComponent name={name} size={32} color="text-primary" />
            <TypographyComponent
              className={styles.label}
              variant="span"
              color="text-primary"
              size={0.75}
            >
              {name}
            </TypographyComponent>
          </li>
        ))}
      </ul>
    </section>
  )
}
