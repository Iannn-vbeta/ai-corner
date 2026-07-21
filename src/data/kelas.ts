export interface MateriItem {
  title: string
  slug: string
}

export interface KelasItem {
  slug: string
  title: string
  description: string
  level: string
  duration: string
  materi: MateriItem[]
}

export const kelasList: KelasItem[] = [
  {
    slug: "machine-learning-dasar",
    title: "Machine Learning Dasar",
    description: "Pelajari konsep fundamental machine learning, supervised & unsupervised learning.",
    level: "Pemula",
    duration: "8 pertemuan",
    materi: [
      { title: "Pengantar AI & Machine Learning", slug: "pengantar-ai-machine-learning" },
      { title: "Python untuk Data Science", slug: "python-untuk-data-science" },
      { title: "Supervised Learning: Regresi", slug: "supervised-learning-regresi" },
      { title: "Supervised Learning: Klasifikasi", slug: "supervised-learning-klasifikasi" },
      { title: "Unsupervised Learning: Clustering", slug: "unsupervised-learning-clustering" },
      { title: "Evaluasi Model", slug: "evaluasi-model" },
      { title: "Feature Engineering", slug: "feature-engineering" },
      { title: "Proyek Akhir", slug: "proyek-akhir-ml" },
    ],
  },
  {
    slug: "deep-learning-dengan-tensorflow",
    title: "Deep Learning dengan TensorFlow",
    description: "Bangun dan latih neural network menggunakan TensorFlow dan Keras.",
    level: "Menengah",
    duration: "10 pertemuan",
    materi: [
      { title: "Review Machine Learning", slug: "review-machine-learning" },
      { title: "Pengantar Neural Network", slug: "pengantar-neural-network" },
      { title: "TensorFlow & Keras Dasar", slug: "tensorflow-keras-dasar" },
      { title: "Convolutional Neural Network", slug: "convolutional-neural-network" },
      { title: "Data Augmentation", slug: "data-augmentation" },
      { title: "Transfer Learning", slug: "transfer-learning" },
      { title: "Recurrent Neural Network", slug: "recurrent-neural-network" },
      { title: "Hyperparameter Tuning", slug: "hyperparameter-tuning" },
      { title: "Deploy Model dengan TensorFlow Serving", slug: "deploy-model-tensorflow-serving" },
      { title: "Proyek Akhir", slug: "proyek-akhir-deep-learning" },
    ],
  },
  {
    slug: "natural-language-processing",
    title: "Natural Language Processing",
    description: "Eksplorasi teknik NLP untuk analisis teks, sentiment, dan chatbot.",
    level: "Menengah",
    duration: "8 pertemuan",
    materi: [
      { title: "Pengantar NLP", slug: "pengantar-nlp" },
      { title: "Text Preprocessing", slug: "text-preprocessing" },
      { title: "Bag-of-Words & TF-IDF", slug: "bag-of-words-tfidf" },
      { title: "Word Embeddings", slug: "word-embeddings" },
      { title: "Sequence Models untuk NLP", slug: "sequence-models-nlp" },
      { title: "Analisis Sentimen", slug: "analisis-sentimen" },
      { title: "Transformer & BERT", slug: "transformer-bert" },
      { title: "Proyek Chatbot", slug: "proyek-chatbot" },
    ],
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    description: "Kenali teknik pengolahan citra dan object detection dengan CNN.",
    level: "Lanjut",
    duration: "10 pertemuan",
    materi: [
      { title: "Pengantar Computer Vision", slug: "pengantar-computer-vision" },
      { title: "Image Processing Dasar", slug: "image-processing-dasar" },
      { title: "CNN Arsitektur", slug: "cnn-arsitektur" },
      { title: "Object Detection dengan YOLO", slug: "object-detection-yolo" },
      { title: "Image Segmentation", slug: "image-segmentation" },
      { title: "Face Recognition", slug: "face-recognition" },
      { title: "GAN untuk Image Generation", slug: "gan-image-generation" },
      { title: "Video Analysis", slug: "video-analysis" },
      { title: "Model Optimization", slug: "model-optimization" },
      { title: "Proyek Akhir", slug: "proyek-akhir-cv" },
    ],
  },
  {
    slug: "reinforcement-learning",
    title: "Reinforcement Learning",
    description: "Pelajari agen cerdas yang belajar dari lingkungan melalui reward.",
    level: "Lanjut",
    duration: "6 pertemuan",
    materi: [
      { title: "Pengantar Reinforcement Learning", slug: "pengantar-reinforcement-learning" },
      { title: "Markov Decision Process", slug: "markov-decision-process" },
      { title: "Dynamic Programming", slug: "dynamic-programming" },
      { title: "Monte Carlo Methods", slug: "monte-carlo-methods" },
      { title: "Q-Learning & Deep Q-Network", slug: "q-learning-deep-q-network" },
      { title: "Proyek Game Agent", slug: "proyek-game-agent" },
    ],
  },
  {
    slug: "ai-untuk-bisnis",
    title: "AI untuk Bisnis",
    description: "Implementasi AI dalam strategi bisnis dan pengambilan keputusan.",
    level: "Pemula",
    duration: "4 pertemuan",
    materi: [
      { title: "AI dalam Dunia Bisnis", slug: "ai-dalam-dunia-bisnis" },
      { title: "Predictive Analytics", slug: "predictive-analytics" },
      { title: "Customer Segmentation", slug: "customer-segmentation" },
      { title: "Proyek Implementasi AI", slug: "proyek-implementasi-ai" },
    ],
  },
]
