import styles from '../styles/Filter.module.css'

const OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

function Filter({ filter, onChange }) {
  return (
    <div className={styles.filter}>
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          className={
            filter === option.value
              ? `${styles.button} ${styles.active}`
              : styles.button
          }
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default Filter
