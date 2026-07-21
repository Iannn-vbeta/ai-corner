import { useParams, Link } from 'react-router-dom'
import { kelasList } from '../data/kelas'

function KelasDetail() {
  const { slug } = useParams()
  const kelas = kelasList.find((k) => k.slug === slug)

  if (!kelas) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
        <h1 className="font-retro text-2xl text-orange italic">Kelas tidak ditemukan</h1>
        <Link to="/kelas" className="font-terminal text-sm text-brown hover:text-orange transition-colors">
          &larr; Kembali ke daftar kelas
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <Link to="/kelas" className="font-terminal text-sm text-brown/70 hover:text-orange transition-colors mb-6 inline-block">
          &larr; Kembali ke daftar kelas
        </Link>
        <div className="mb-3">
          <span className="font-terminal text-xs text-brown/70">{kelas.duration}</span>
        </div>
        <h1 className="font-retro text-3xl sm:text-4xl text-brown-dark mb-4 leading-tight italic">
          {kelas.title}
        </h1>
        <p className="font-terminal text-sm text-brown mb-8 leading-relaxed">{kelas.description}</p>
        <h2 className="font-retro text-xl text-mustard mb-5 italic">Daftar Materi</h2>
        <ol className="space-y-3">
          {kelas.materi.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-4 border-2 border-warm-border bg-cream-dark px-4 py-3 transition-all hover:border-orange hover:shadow-[2px_2px_0_#b85c22]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-mustard/50 font-terminal text-sm text-brown">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Link
                to={`/kelas/${kelas.slug}/${item.slug}`}
                className="font-terminal text-sm text-brown-dark hover:text-orange transition-colors"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default KelasDetail
