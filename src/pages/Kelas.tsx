import { Link } from 'react-router-dom'
import { kelasList } from '../data/kelas'

function Kelas() {
  return (
    <div className="flex flex-col items-center px-4 py-12">
      <h1 className="font-retro text-5xl sm:text-6xl text-mustard text-center mb-2 italic">
        Kelas
      </h1>
      <p className="font-terminal text-base text-brown text-center mb-10 max-w-md">
        Pilih kelas dan kuasai AI.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {kelasList.map((kelas) => (
          <Link
            key={kelas.slug}
            to={`/kelas/${kelas.slug}`}
            className="group block border-2 border-warm-border bg-cream-dark p-6 transition-all hover:border-orange hover:shadow-[4px_4px_0_#b85c22]"
          >
            <div className="mb-4">
              <span className="font-terminal text-xs text-brown/70">{kelas.duration}</span>
            </div>
            <h2 className="font-retro text-lg text-brown-dark mb-3 group-hover:text-orange transition-colors">
              {kelas.title}
            </h2>
            <p className="font-terminal text-sm text-brown leading-relaxed">
              {kelas.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Kelas
