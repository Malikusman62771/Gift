import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>❤️ My Love</h2>
        <button className="mobile-toggle" onClick={() => setOpen((prev) => !prev)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div className={`links ${open ? 'open' : ''}`}>
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          Home
        </NavLink>
        {/* <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'active' : '')}>
          Gallery
        </NavLink> */}
        <NavLink to="/message" className={({ isActive }) => (isActive ? 'active' : '')}>
          Message
        </NavLink>
        <NavLink to="/surprise" className={({ isActive }) => (isActive ? 'active' : '')}>
          Surprise
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
