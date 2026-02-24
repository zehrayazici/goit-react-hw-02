import styles from './Feedback.module.css'

export default function Feedback({ good, neutral, bad, totalFeedback, positiveFeedback }) {
  return (
    <ul className={styles.list}>
      <li className={styles.item}>
        <span>Good</span>
        <span>{good}</span>
      </li>
      <li className={styles.item}>
        <span>Neutral</span>
        <span>{neutral}</span>
      </li>
      <li className={styles.item}>
        <span>Bad</span>
        <span>{bad}</span>
      </li>
      <li className={styles.item}>
        <span>Total</span>
        <span>{totalFeedback}</span>
      </li>
      <li className={styles.item}>
        <span>Positive</span>
        <span>{positiveFeedback}%</span>
      </li>
    </ul>
  )
}