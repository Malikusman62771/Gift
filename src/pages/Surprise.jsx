import { useState } from 'react'

function Surprise() {
  const [open, setOpen] = useState(false)

  return (
    <div className="page surprise-page">
      <h1>Birthday Surprise 🎁</h1>

      <div className="card surprise-card">
        <h2>For My Beautiful Wife ❤️</h2>

        <p>
          Happy Birthday to the woman who owns my heart. You make every day brighter and every moment memorable.
        </p>

        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          Open Surprise
        </button>
      </div>

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <h2>Surprise!</h2>
            <p>
              I LOVE YOU FOREVER ❤️
              <br />
              Thank you for being my partner, my best friend, and my forever.
            </p>
            <div className="gift-grid">
              <div>
                <strong>1.</strong>
                <span>Dreamy date night</span>
              </div>
              <div>
                <strong>2.</strong>
                <span>Endless hugs</span>
              </div>
              <div>
                <strong>3.</strong>
                <span>A lifetime of love</span>
              </div>
            </div>
            <button className="btn btn-secondary" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Surprise
