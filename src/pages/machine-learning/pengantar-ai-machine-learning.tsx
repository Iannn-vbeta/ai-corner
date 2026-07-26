import { Link } from 'react-router-dom'

function PengantarAiMachineLearning() {
  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <Link
          to="/kelas/machine-learning-dasar"
          className="text-sm text-purple-600 hover:underline mb-4 inline-block"
        >
          &larr; Kembali ke kelas
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Pengantar AI & Machine Learning</h1>
        <p className="text-gray-700 leading-relaxed">
          AI (Artificial Intelligence) adalah bidang ilmu yang berfokus pada pembuatan sistem komputer
          yang dapat meniru kemampuan manusia seperti memahami data, mengenali pola, dan mengambil
          keputusan. Salah satu cabang utamanya adalah Machine Learning, yaitu metode yang memungkinkan
          mesin belajar dari data tanpa harus diprogram secara eksplisit untuk setiap tugas. Dengan
          pendekatan ini, model dapat terus meningkat seiring bertambahnya data, sehingga banyak
          digunakan dalam rekomendasi produk, deteksi spam, hingga pengenalan gambar dan suara.
        </p>
        
      </div>
    </div>
  )
}

export default PengantarAiMachineLearning
