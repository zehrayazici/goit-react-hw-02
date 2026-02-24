import styles from './Options.module.css'

export default function Options({ updateFeedback, resetFeedback, totalFeedback }) {
  return (
    <div className={styles.options}>
      <div className={styles.buttons}>
        <button
          className={`${styles.btn} ${styles.good}`}
          onClick={() => updateFeedback('good')}
        >
          Good
        </button>
        <button
          className={`${styles.btn} ${styles.neutral}`}
          onClick={() => updateFeedback('neutral')}
        >
          Neutral
        </button>
        <button
          className={`${styles.btn} ${styles.bad}`}
          onClick={() => updateFeedback('bad')}
        >
          Bad
        </button>
      </div>
      {totalFeedback > 0 && (
        <button className={styles.reset} onClick={resetFeedback}>
          Reset
        </button>
      )}
    </div>
  )
}
