import { useEffect, useState } from 'react'

function getTimeRemaining(targetTime) {
  const total = Math.max(Date.parse(targetTime) - Date.now(), 0)
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))

  return { total, days, hours, minutes, seconds }
}

function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(targetDate))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(targetDate))
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <section className="countdown-panel">
      <div className="countdown-card">
        <span>{timeLeft.days}</span>
        <p>Days</p>
      </div>
      <div className="countdown-card">
        <span>{timeLeft.hours}</span>
        <p>Hours</p>
      </div>
      <div className="countdown-card">
        <span>{timeLeft.minutes}</span>
        <p>Minutes</p>
      </div>
      <div className="countdown-card">
        <span>{timeLeft.seconds}</span>
        <p>Seconds</p>
      </div>
    </section>
  )
}

export default Countdown
