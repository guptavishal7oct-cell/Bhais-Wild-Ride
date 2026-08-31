import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import GameDemo from './pages/GameDemo'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/play" element={<GameDemo />} />
    </Routes>
  )
}

export default App
