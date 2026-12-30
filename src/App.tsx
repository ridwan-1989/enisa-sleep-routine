import { useState } from 'react'
import styles from './App.module.css'
import { choices } from './choices'
import { Wheel } from './components/Wheel'
import { nextRotation, pickWinner } from './spin'

export default function App() {
  const [rotation, setRotation] = useState(0)
  const [winner, setWinner] = useState<number | null>(null)
  const [spinning, setSpinning] = useState(false)

  function spin() {
    const next = pickWinner(choices.length)
    setWinner(next)
    setRotation(nextRotation(rotation, next, choices.length))
    setSpinning(true)
  }

  const result = !spinning && winner !== null ? choices[winner].result : null

  return (
    <main className={styles.page}>
      <h1 className={styles.title} aria-live="polite">
        {result ?? 'Who does bedtime tonight?'}
      </h1>
      <Wheel choices={choices} rotation={rotation} onSpinEnd={() => setSpinning(false)} />
      <button className={styles.button} type="button" onClick={spin} disabled={spinning}>
        {spinning ? 'Spinning…' : result ? 'Spin again' : 'Spin'}
      </button>
    </main>
  )
}
