import React from "react";

const Profil: React.FC = () => {
  return (
    <div className="min-h-screen  bg-gray-50 font-poppins">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-bold text-white font-poppins">Profil Lembaga</h1>
          <p className="text-[15px] text-white text-center font-poppins">
            Profil Kementerian Ekonomi Kreatif / Badan Ekonomi Kreatif
          </p>
        </div>
      </section>

      <section className="w-full bg-gray-100 py-12">
        <div className="max-w-[1000px] mx-auto px-6 text-center space-y-3">
          <h2 className="text-3xl font-bold text-gray-900">
            Profil Kementerian Ekonomi Kreatif / Badan Ekonomi Kreatif
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kementerian Ekonomi Kreatif dan Badan Ekonomi Kreatif merupakan lembaga yang berperan
            penting dalam mengembangkan potensi ekonomi kreatif nasional, memperkuat daya saing,
            serta mendukung kontribusi sektor kreatif terhadap perekonomian Indonesia.
          </p>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 py-5 space-y-14">
        <div className="bg-white rounded-2xl shadow-md p-8 space-y-4 text-gray-700 leading-relaxed">
          <p>
            <span className="font-semibold text-indigo-600">
              Kementerian Ekonomi Kreatif/Badan Ekonomi Kreatif
            </span>{" "}
            dibentuk berdasarkan Peraturan Presiden Nomor 199 Tahun 2024 tentang Kementerian Ekonomi
            Kreatif, dan Peraturan Presiden Nomor 200 Tahun 2024 tentang Badan Ekonomi Kreatif.
          </p>
          <p>
            <span className="font-semibold text-indigo-600">Kementerian Ekonomi Kreatif</span>{" "}
            adalah kementerian yang menyelenggarakan sub-urusan pemerintahan ekonomi kreatif yang
            merupakan lingkup urusan pemerintahan di bidang pariwisata.
          </p>
          <p>
            <span className="font-semibold text-indigo-600">Kementerian Ekonomi Kreatif</span>{" "}
            mempunyai tugas membantu Presiden dalam menyelenggarakan pemerintahan negara di bidang
            ekonomi kreatif.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Fungsi Utama Kementerian Ekonomi Kreatif
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Perumusan dan penetapan kebijakan di bidang ekonomi kreatif.",
              "Koordinasi dan sinkronisasi pelaksanaan kebijakan di bidang ekonomi kreatif.",
              "Koordinasi pelaksanaan tugas, pembinaan, dan dukungan administrasi.",
              "Pengelolaan barang milik/kekayaan negara.",
              "Pengawasan pelaksanaan tugas di lingkungan Kementerian.",
              "Pelaksanaan fungsi lain yang diberikan oleh Presiden.",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow p-5 text-gray-700 hover:shadow-lg transition"
              >
                <p className="leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className=" bg-gradient-to-tr from-[#004E7E] to-[#008DE4] rounded-2xl shadow-inner p-8 space-y-5">
          <h2 className="text-2xl font-bold text-white">Badan Ekonomi Kreatif (Bekraf)</h2>
          <p className="text-white leading-relaxed">
            <span className="font-semibold text-white">Badan Ekonomi Kreatif (Bekraf)</span>
            adalah Lembaga Pemerintah Non Kementerian yang menyelenggarakan tugas pemerintahan di
            bidang ekonomi kreatif dan bertanggung jawab langsung kepada Presiden.
          </p>
          <p className="text-white leading-relaxed">
            Bekraf memiliki peran penting dalam melaksanakan kebijakan, mengawasi pelaksanaan tugas,
            serta memastikan perkembangan ekonomi kreatif berjalan sesuai regulasi.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Tugas dan Fungsi Tambahan
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Perumusan dan penetapan kebijakan tambahan di bidang ekonomi kreatif.",
              "Koordinasi lintas sektor dalam mendukung ekonomi kreatif.",
              "Pembinaan dan dukungan administrasi tingkat lanjut.",
              "Pengelolaan aset dan kekayaan negara secara inovatif.",
              "Pengawasan ketat atas pelaksanaan program.",
              "Fungsi lain yang diberikan oleh Presiden sesuai kebutuhan.",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow p-5 text-gray-700 hover:shadow-lg transition"
              >
                <p className="leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profil;
