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
    <div className="flex justify-center px-6 py-16">
      <div className="flex gap-10 w-4/5 max-w-full">
        <div className="flex-1 min-w-0">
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

        <aside className="w-72 shrink-0">
          <div className="sticky top-6 border-2 border-warm-border bg-cream-dark p-5">
            <h3 className="font-retro text-base text-mustard mb-4 italic border-b border-warm-border pb-3">
              Daftar Materi
            </h3>
            <ol className="space-y-2">
              {kelas.materi.map((item, index) => {
                const isActive = item.slug === materiSlug
                return (
                  <li key={item.slug}>
                    <Link
                      to={`/kelas/${kelas.slug}/${item.slug}`}
                      className={`flex items-center gap-3 font-terminal text-sm px-3 py-2 transition-colors ${
                        isActive
                          ? 'bg-orange text-cream font-bold'
                          : 'text-brown hover:bg-orange/10 hover:text-orange'
                      }`}
                    >
                      <span className="shrink-0 w-5 text-center">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default MateriDetail
