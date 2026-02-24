import styles from './Notification.module.css'

export default function Notification() {
  return (
    <div className={styles.notification}>
      <p className={styles.message}>No feedback yet.</p>
      <p className={styles.hint}>Be the first to share your thoughts!</p>
    </div>
  )
}
