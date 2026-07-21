import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Beranda from './pages/Beranda'
import Tentang from './pages/Tentang'
import Kelas from './pages/Kelas'
import KelasDetail from './pages/KelasDetail'
import MateriDetail from './pages/MateriDetail'

function App() {
  return (
    <BrowserRouter>
      <nav className="flex items-center justify-center gap-16 border-b-2 border-warm-border bg-cream px-8 py-5">
        <Link
          to="/"
          className="font-terminal text-sm font-bold uppercase tracking-widest text-brown hover:text-orange transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-orange after:transition-all hover:after:w-full"
        >
          Beranda
        </Link>
        <Link
          to="/tentang"
          className="font-terminal text-sm font-bold uppercase tracking-widest text-brown hover:text-orange transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-orange after:transition-all hover:after:w-full"
        >
          Tentang
        </Link>
        <Link
          to="/kelas"
          className="font-terminal text-sm font-bold uppercase tracking-widest text-brown hover:text-orange transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-orange after:transition-all hover:after:w-full"
        >
          Kelas
        </Link>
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
