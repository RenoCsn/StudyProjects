import type { ReactNode } from 'react'

import styles from './DocTable.module.css'

type DocTableProps = {
  columns: string[]
  rows: ReactNode[][]
}

export function DocTable({ columns, rows }: DocTableProps) {
  return (
    <div className={styles.scroll}>
      <table className={`${styles.table} sb-unstyled`}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${columns[0]}-${index}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${columns[cellIndex]}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type DocCodeProps = {
  children: string
}

export function DocCode({ children }: DocCodeProps) {
  return <code className={styles.code}>{children}</code>
}
