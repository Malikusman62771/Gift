import { useEffect, useState } from 'react'

const messageText = `My love, every day with you feels beautiful.
Your smile makes my world brighter.
I promise to always stand beside you,
support you, and love you forever ❤️`

const loveReasons = [
  'You make ordinary days magical.',
  'Your laughter is my favorite sound.',
  'I cherish every memory we create.',
  'You are my comfort and my adventure.',
]

function Message() {
  const [typedText, setTypedText] = useState('')

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setTypedText(messageText.slice(0, index + 1))
      index += 1
      if (index >= messageText.length) {
        clearInterval(interval)
      }
    }, 40)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="page message-page">
      <h1>Special Message 💌</h1>

      <div className="message-panel">
        <p className="message-text">{typedText}</p>
      </div>

      <div className="reasons-grid">
        {loveReasons.map((reason) => (
          <div key={reason} className="reason-card">
            <span>💖</span>
            <p>{reason}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Message
