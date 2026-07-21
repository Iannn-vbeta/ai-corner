import { Link } from 'react-router-dom'

function RecurrentNeuralNetwork() {
  return (
    <div className="flex flex-col items-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <Link
          to="/kelas/deep-learning-dengan-tensorflow"
          className="text-sm text-purple-600 hover:underline mb-4 inline-block"
        >
          &larr; Kembali ke kelas
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Recurrent Neural Network</h1>
        <p className="text-gray-600">Konten materi <strong>Recurrent Neural Network</strong> sedang dikembangkan.</p>
      </div>
    </div>
  )
}

export default RecurrentNeuralNetwork
