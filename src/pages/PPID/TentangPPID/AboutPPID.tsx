import React from "react";

const commitments = [
  "Mendukung dan memfasilitasi pelaku ekonomi kreatif lokal.",
  "Meningkatkan kualitas dan daya saing produk kreatif Bontang.",
  "Menjadi penghubung antara kreator, pasar, dan investor.",
  "Menjadikan Bontang sebagai kota kreatif yang inklusif dan berkelanjutan.",
];

const CommitmentCard: React.FC<{ text: string }> = ({ text }) => (
  <div className="bg-white rounded-xl shadow p-5 text-gray-700 hover:shadow-lg transition">
    <p className="leading-relaxed">{text}</p>
  </div>
);

const AboutPPID: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-12 pb-8 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Tentang PPID</h1>
          <p className="text-sm sm:text-base text-white text-center max-w-2xl">
            Seputar Informasi PPID Kemenparekraf / Bekraf Republik Indonesia
          </p>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <article className="space-y-5 text-gray-700 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Pelayanan Publik di Lingkungan Kementerian EKRAF / Badan Kreatif
          </h2>
          <p>
            PPID Kementerian Ekraf/Badan Ekraf merupakan layanan informasi satu pintu untuk
            membangun mekanisme layanan informasi melalui interkoneksi dan sinergi data dari
            masing-masing unit kerja.
          </p>
          <p>
            Kami percaya bahwa kreativitas adalah salah satu kekuatan utama dalam mendorong
            pertumbuhan ekonomi dan membuka lapangan kerja di masa depan. Karena itu, Ekraf Bontang
            aktif menyelenggarakan pelatihan, pendampingan, promosi, serta kolaborasi antara
            komunitas, pelaku usaha, dan pemerintah. Contoh kegiatan nyata meliputi pelatihan desain
            produk untuk UMKM, festival seni lokal, dan inkubasi bisnis kreatif.
          </p>
          <p>
            Tak hanya untuk pelaku usaha yang telah berjalan, Ekraf Bontang juga terbuka bagi
            generasi muda dan pemula yang ingin mulai berkarya dan berinovasi.
          </p>
        </article>

        <article className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">
            Melalui semangat kolaborasi dan inovasi, Ekraf Bontang berkomitmen untuk:
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {commitments.map((item, i) => (
              <CommitmentCard key={i} text={item} />
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed">
            Dengan dukungan semua pihak, Ekraf Bontang terus bergerak menuju ekosistem kreatif yang
            mandiri, adaptif terhadap teknologi, dan mampu bersaing di tingkat regional maupun
            nasional.
          </p>
          <p className="font-semibold text-gray-800">
            Mari tumbuh bersama, ciptakan karya, dan wujudkan Bontang yang lebih kreatif!
          </p>
        </article>
      </section>
    </main>
  );
};

export default AboutPPID;
