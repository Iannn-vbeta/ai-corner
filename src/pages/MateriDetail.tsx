import { useParams, Link } from 'react-router-dom'
import { kelasList } from '../data/kelas'

function MateriDetail() {
  const { slug, materiSlug } = useParams()
  const kelas = kelasList.find((k) => k.slug === slug)
  const materi = kelas?.materi.find((m) => m.slug === materiSlug)

  if (!kelas || !materi) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
        <h1 className="font-retro text-2xl text-orange italic">Materi tidak ditemukan</h1>
        <Link to="/kelas" className="font-terminal text-sm text-brown hover:text-orange transition-colors">
          &larr; Kembali ke daftar kelas
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center px-6 py-16">
      <div className="w-4/5 max-w-full">
        <Link
          to={`/kelas/${kelas.slug}`}
          className="font-terminal text-sm text-brown/70 hover:text-orange transition-colors mb-6 inline-block"
        >
          &larr; Kembali ke {kelas.title}
        </Link>
        <div className="mb-4">
          <span className="font-terminal text-sm text-brown/70">{kelas.duration}</span>
        </div>
        <div className="border-2 border-warm-border bg-cream-dark p-10">
          <h1 className="font-retro text-3xl sm:text-4xl text-brown-dark mb-6 leading-tight italic">
            {materi.title}
          </h1>
          <div className="h-0.5 w-full bg-gradient-to-r from-mustard/50 via-orange/50 to-transparent my-6"></div>
          <p className="font-terminal text-base text-brown leading-relaxed">
            Materi ini adalah bagian dari kelas <span className="text-orange font-bold">{kelas.title}</span>.
            Konten sedang dikembangkan.
          </p>
        </div>
      </div>
    </div>
  )
}

export default MateriDetail
