import { useState, useEffect } from 'react'
import Description from '../Description/Description'
import Options from '../Options/Options'
import Feedback from '../Feedback/Feedback'
import Notification from '../Notification/Notification'
import styles from './App.module.css'

const STORAGE_KEY = 'sip-happens-feedback'

const defaultFeedback = { good: 0, neutral: 0, bad: 0 }

export default function App() {
  const [feedback, setFeedback] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultFeedback
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedback))
  }, [feedback])

  const updateFeedback = feedbackType => {
    setFeedback(prev => ({ ...prev, [feedbackType]: prev[feedbackType] + 1 }))
  }

  const resetFeedback = () => {
    setFeedback(defaultFeedback)
  }

  const { good, neutral, bad } = feedback
  const totalFeedback = good + neutral + bad
  const positiveFeedback = totalFeedback
    ? Math.round((good / totalFeedback) * 100)
    : 0

  return (
    <div className={styles.card}>
      <Description />
      <Options
        updateFeedback={updateFeedback}
        resetFeedback={resetFeedback}
        totalFeedback={totalFeedback}
      />
      {totalFeedback > 0 ? (
        <Feedback
          good={good}
          neutral={neutral}
          bad={bad}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification />
      )}
    </div>
  )
}
