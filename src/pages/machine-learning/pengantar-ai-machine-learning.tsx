import { Link } from "react-router-dom";

function PengantarAiMachineLearning() {
  return (
    <>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Pengantar AI & Machine Learning
      </h1>
      <p className="text-gray-700 text-justify leading-relaxed">
        <span className="font-bold ">Apa itu AI dan Machine Learning?</span>{" "}
        Seperti yang kita ketahui, AI (Artificial Intelligence) adalah bidang
        ilmu komputer yang berfokus pada pengembangan sistem yang dapat meniru
        perilaku manusia. Machine Learning adalah salah satu cabang dari AI yang
        memungkinkan komputer untuk belajar dari data dan meningkatkan
        kinerjanya seiring waktu tanpa harus diprogram secara eksplisit.
      </p>
      <p className="text-gray-700 text-justify leading-relaxed mt-4">
        Dalam materi ini, kita akan membahas konsep dasar AI dan Machine
        Learning, termasuk jenis-jenis Machine Learning seperti supervised
        learning, unsupervised learning, dan reinforcement learning. Kita juga
        akan melihat bagaimana algoritma Machine Learning bekerja dan bagaimana
        mereka dapat diterapkan dalam berbagai bidang.
      </p>
      <p className="text-gray-700 text-justify leading-relaxed mt-4">
        Sebelum itu kita akan membahas sejarah singkat AI dan Machine Learning,
        serta perkembangan teknologi yang telah membawa kita ke era modern ini.
        Dengan pemahaman dasar ini, kita akan siap untuk menjelajahi dunia
        Machine Learning lebih dalam di materi-materi berikutnya.
      </p>
      <p className="text-gray-700 text-justify leading-relaxed mt-4">
        Mari kita mulai perjalanan kita dalam memahami AI dan Machine Learning!
      </p>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
          Sejarah Machine Learning
        </h2>
        <p className="text-gray-700 text-justify leading-relaxed mt-4">
          Perkembangan machine learning dimulai pada tahun 1943, ketika Warren
          McCulloch dan Walter Pitts memperkenalkan model matematika yang meniru
          cara kerja sel saraf manusia. Kemudian pada tahun 1950, Alan Turing
          memperkenalkan Turing Test untuk menguji apakah mesin dapat berpikir
          seperti manusia. Dua tahun kemudian, Arthur Samuel mengembangkan
          program permainan dam yang mampu belajar dari pengalaman dan menjadi
          pelopor machine learning. Pada tahun 1957, Frank Rosenblatt
          menciptakan Perceptron, model jaringan saraf tiruan pertama yang
          menjadi dasar perkembangan neural network. Memasuki tahun 1980-an,
          penelitian kembali berkembang melalui metode backpropagation yang
          membuat jaringan saraf mampu belajar lebih efektif. Pada tahun
          1990-an, machine learning mulai diterapkan untuk mengenali tulisan
          tangan, menyaring email spam, dan memprediksi data. Selanjutnya, tahun
          2006 menjadi awal kebangkitan deep learning berkat penelitian Geoffrey
          Hinton. Pada tahun 2012, model AlexNet menunjukkan keberhasilan besar
          dalam pengenalan gambar dan mendorong perkembangan AI modern. Sejak
          tahun 2022 hingga sekarang, machine learning berkembang sangat pesat
          melalui teknologi AI generatif yang mampu membuat teks, gambar, dan
          berbagai konten secara otomatis. Saat ini, machine learning digunakan
          di berbagai bidang, seperti kesehatan, pendidikan, transportasi,
          keuangan, dan teknologi, serta terus berkembang untuk membantu
          berbagai aktivitas manusia.
        </p>
      </div>
      <p className="text-gray-700 text-justify leading-relaxed mt-4">
        Nahh, setelah kita mengetahui sejarah singkat dari Machine Learning,
        sekarang kita akan membahas konsep dasar dari Machine Learning itu
        sendiri.
      </p>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
          Konsep Dasar Machine Learning
        </h2>
        <p className="text-gray-700 text-justify leading-relaxed mt-4">
          Machine Learning adalah metode analisis data yang memungkinkan
          komputer untuk belajar dari data dan membuat prediksi atau keputusan
          tanpa diprogram secara eksplisit. Ada beberapa konsep dasar dalam
          Machine Learning, termasuk supervised learning, unsupervised learning,
          dan reinforcement learning. Supervised learning melibatkan pelatihan
          model dengan data berlabel, di mana model belajar dari input dan
          output yang diketahui. Unsupervised learning digunakan untuk menemukan
          pola atau struktur dalam data yang tidak berlabel. Reinforcement
          learning adalah metode di mana agen belajar melalui interaksi dengan
          lingkungan dan menerima umpan balik berupa reward atau punishment.
          Selain itu, ada juga konsep overfitting dan underfitting yang penting
          untuk dipahami dalam Machine Learning. Overfitting terjadi ketika
          model terlalu kompleks dan menyesuaikan diri dengan data pelatihan,
          sehingga kinerjanya buruk pada data baru. Underfitting terjadi ketika
          model terlalu sederhana dan tidak mampu menangkap pola dalam data.
          Untuk mengatasi masalah ini, kita dapat menggunakan teknik
          regularisasi, cross-validation, dan memilih model yang tepat. Dengan
          memahami konsep dasar ini, kita dapat lebih efektif dalam membangun
          dan menerapkan model Machine Learning.
        </p>
      </div>
    </>
  );
}

export default PengantarAiMachineLearning;
