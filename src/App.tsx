import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Beranda from './pages/Beranda'
import Tentang from './pages/Tentang'
import Kelas from './pages/Kelas'
import KelasDetail from './pages/KelasDetail'
import MateriDetail from './pages/MateriDetail'

function App() {
  return (
    <BrowserRouter>
      <nav className="flex items-center justify-center gap-8 border-b-2 border-warm-border/50 bg-cream px-4 py-5">
        <Link to="/" className="font-retro text-sm text-brown hover:text-orange tracking-wide transition-colors">Beranda</Link>
        <Link to="/tentang" className="font-retro text-sm text-brown hover:text-orange tracking-wide transition-colors">Tentang</Link>
        <Link to="/kelas" className="font-retro text-sm text-brown hover:text-orange tracking-wide transition-colors">Kelas</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kelas" element={<Kelas />} />
        <Route path="/kelas/:slug" element={<KelasDetail />} />
        <Route path="/kelas/:slug/:materiSlug" element={<MateriDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
