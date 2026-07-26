import { useParams, Link } from "react-router-dom";
import { kelasList } from "../data/kelas";

//machine learning
import PengantarAiMachineLearning from "./machine-learning/pengantar-ai-machine-learning";
import PythonUntukDataScience from "./machine-learning/python-untuk-data-science";
import SupervisedLearningRegresi from "./machine-learning/supervised-learning-regresi";
import SupervisedLearningKlasifikasi from "./machine-learning/supervised-learning-klasifikasi";
import UnsupervisedLearningClustering from "./machine-learning/unsupervised-learning-clustering";
import EvaluasiModel from "./machine-learning/evaluasi-model";
import FeatureEngineering from "./machine-learning/feature-engineering";
import ProyekAkhirMl from "./machine-learning/proyek-akhir-ml";

// deep learning
import ReviewMachineLearning from "./deep-learning-dengan-tensorflow/review-machine-learning";
import PengantarNeuralNetwork from "./deep-learning-dengan-tensorflow/pengantar-neural-network";
import TensorflowKerasDasar from "./deep-learning-dengan-tensorflow/tensorflow-keras-dasar";
import ConvolutionalNeuralNetwork from "./deep-learning-dengan-tensorflow/convolutional-neural-network";
import DataAugmentation from "./deep-learning-dengan-tensorflow/data-augmentation";
import TransferLearning from "./deep-learning-dengan-tensorflow/transfer-learning";
import RecurrentNeuralNetwork from "./deep-learning-dengan-tensorflow/recurrent-neural-network";
import HyperparameterTuning from "./deep-learning-dengan-tensorflow/hyperparameter-tuning";
import DeployModelTensorflowServing from "./deep-learning-dengan-tensorflow/deploy-model-tensorflow-serving";
import ProyekAkhirDeepLearning from "./deep-learning-dengan-tensorflow/proyek-akhir-deep-learning";

import PengantarNlp from "./natural-language-processing/pengantar-nlp";
import TextPreprocessing from "./natural-language-processing/text-preprocessing";
import BagOfWordsTfidf from "./natural-language-processing/bag-of-words-tfidf";
import WordEmbeddings from "./natural-language-processing/word-embeddings";
import SequenceModelsNlp from "./natural-language-processing/sequence-models-nlp";
import AnalisisSentimen from "./natural-language-processing/analisis-sentimen";
import TransformerBert from "./natural-language-processing/transformer-bert";
import ProyekChatbot from "./natural-language-processing/proyek-chatbot";

import PengantarComputerVision from "./computer-vision/pengantar-computer-vision";
import ImageProcessingDasar from "./computer-vision/image-processing-dasar";
import CnnArsitektur from "./computer-vision/cnn-arsitektur";
import ObjectDetectionYolo from "./computer-vision/object-detection-yolo";
import ImageSegmentation from "./computer-vision/image-segmentation";
import FaceRecognition from "./computer-vision/face-recognition";
import GanImageGeneration from "./computer-vision/gan-image-generation";
import VideoAnalysis from "./computer-vision/video-analysis";
import ModelOptimization from "./computer-vision/model-optimization";
import ProyekAkhirCv from "./computer-vision/proyek-akhir-cv";

import PengantarReinforcementLearning from "./reinforcement-learning/pengantar-reinforcement-learning";
import MarkovDecisionProcess from "./reinforcement-learning/markov-decision-process";
import DynamicProgramming from "./reinforcement-learning/dynamic-programming";
import MonteCarloMethods from "./reinforcement-learning/monte-carlo-methods";
import QLearningDeepQNetwork from "./reinforcement-learning/q-learning-deep-q-network";
import ProyekGameAgent from "./reinforcement-learning/proyek-game-agent";

const materiComponents: Record<string, Record<string, React.ComponentType>> = {
  "machine-learning": {
    "pengantar-ai-machine-learning": PengantarAiMachineLearning,
    numpy: PythonUntukDataScience,
    "supervised-learning-regresi": SupervisedLearningRegresi,
    "supervised-learning-klasifikasi": SupervisedLearningKlasifikasi,
    "unsupervised-learning-clustering": UnsupervisedLearningClustering,
    "evaluasi-model": EvaluasiModel,
    "feature-engineering": FeatureEngineering,
    "proyek-akhir-ml": ProyekAkhirMl,
  },
  "deep-learning-dengan-tensorflow": {
    "review-machine-learning": ReviewMachineLearning,
    "pengantar-neural-network": PengantarNeuralNetwork,
    "tensorflow-keras-dasar": TensorflowKerasDasar,
    "convolutional-neural-network": ConvolutionalNeuralNetwork,
    "data-augmentation": DataAugmentation,
    "transfer-learning": TransferLearning,
    "recurrent-neural-network": RecurrentNeuralNetwork,
    "hyperparameter-tuning": HyperparameterTuning,
    "deploy-model-tensorflow-serving": DeployModelTensorflowServing,
    "proyek-akhir-deep-learning": ProyekAkhirDeepLearning,
  },
  "natural-language-processing": {
    "pengantar-nlp": PengantarNlp,
    "text-preprocessing": TextPreprocessing,
    "bag-of-words-tfidf": BagOfWordsTfidf,
    "word-embeddings": WordEmbeddings,
    "sequence-models-nlp": SequenceModelsNlp,
    "analisis-sentimen": AnalisisSentimen,
    "transformer-bert": TransformerBert,
    "proyek-chatbot": ProyekChatbot,
  },
  "computer-vision": {
    "pengantar-computer-vision": PengantarComputerVision,
    "image-processing-dasar": ImageProcessingDasar,
    "cnn-arsitektur": CnnArsitektur,
    "object-detection-yolo": ObjectDetectionYolo,
    "image-segmentation": ImageSegmentation,
    "face-recognition": FaceRecognition,
    "gan-image-generation": GanImageGeneration,
    "video-analysis": VideoAnalysis,
    "model-optimization": ModelOptimization,
    "proyek-akhir-cv": ProyekAkhirCv,
  },
  "reinforcement-learning": {
    "pengantar-reinforcement-learning": PengantarReinforcementLearning,
    "markov-decision-process": MarkovDecisionProcess,
    "dynamic-programming": DynamicProgramming,
    "monte-carlo-methods": MonteCarloMethods,
    "q-learning-deep-q-network": QLearningDeepQNetwork,
    "proyek-game-agent": ProyekGameAgent,
  },
};

function MateriDetail() {
  const { slug, materiSlug } = useParams();
  const kelas = kelasList.find((k) => k.slug === slug);
  const materi = kelas?.materi.find((m) => m.slug === materiSlug);

  if (!kelas || !materi) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
        <h1 className="font-retro text-2xl text-orange italic">
          Materi tidak ditemukan
        </h1>
        <Link
          to="/kelas"
          className="font-terminal text-sm text-brown hover:text-orange transition-colors"
        >
          &larr; Kembali ke daftar kelas
        </Link>
      </div>
    );
  }

  const ContentComponent =
    slug && materiSlug ? materiComponents[slug]?.[materiSlug] : undefined;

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
          {ContentComponent ? (
            <ContentComponent />
          ) : (
            <div className="border-2 border-warm-border bg-cream-dark p-10">
              <p className="font-terminal text-base text-brown leading-relaxed">
                Materi ini adalah bagian dari kelas{" "}
                <span className="text-orange font-bold">{kelas.title}</span>.
                Konten sedang dikembangkan.
              </p>
            </div>
          )}
        </div>

        <aside className="w-64 shrink-0">
          <div className="sticky top-6 border-2 border-warm-border bg-cream-dark p-5">
            <h3 className="font-retro text-base text-mustard mb-4 italic border-b border-warm-border pb-3">
              Daftar Materi
            </h3>
            <ol className="space-y-2">
              {kelas.materi.map((item, index) => {
                const isActive = item.slug === materiSlug;
                return (
                  <li key={item.slug}>
                    <Link
                      to={`/kelas/${kelas.slug}/${item.slug}`}
                      className={`flex items-center gap-3 font-terminal text-sm px-3 py-2 transition-colors ${
                        isActive
                          ? "bg-orange text-cream font-bold"
                          : "text-brown hover:bg-orange/10 hover:text-orange"
                      }`}
                    >
                      <span className="shrink-0 w-5 text-center">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default MateriDetail;
