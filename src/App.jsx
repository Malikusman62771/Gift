
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
// import Gallery from './pages/Gallery'
import Message from './pages/Message'
import Surprise from './pages/Surprise'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/gallery" element={<Gallery />} /> */}
        <Route path="/message" element={<Message />} />
        <Route path="/surprise" element={<Surprise />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
