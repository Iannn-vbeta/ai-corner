import { Link } from 'react-router-dom'

function SupervisedLearningKlasifikasi() {
  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <Link
          to="/kelas/machine-learning-dasar"
          className="text-sm text-purple-600 hover:underline mb-4 inline-block"
        >
          &larr; Kembali ke kelas
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Supervised Learning: Klasifikasi</h1>
        <p className="text-gray-600">Konten materi <strong>Supervised Learning: Klasifikasi</strong> sedang dikembangkan.</p>
      </div>
    </div>
  )
}

export default SupervisedLearningKlasifikasi
