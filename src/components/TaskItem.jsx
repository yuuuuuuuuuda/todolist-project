import styles from '../styles/TaskItem.module.css'

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? styles.completed : ''}>
          {task.text}
        </span>
      </label>
      <button className={styles.deleteButton} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
}

export default TaskItem
