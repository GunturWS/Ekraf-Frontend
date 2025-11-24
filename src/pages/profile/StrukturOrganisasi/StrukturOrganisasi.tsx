import React from "react";

const StrukturOrganisasi: React.FC = () => {
  return (
    <div className="min-h-screen  bg-gray-50 font-poppins">
      {/* Header */}
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          {/* Judul */}
          <h1 className="text-3xl font-bold text-white font-poppins">STRUKTUR ORGANISASI</h1>
          {/* Subjudul */}
          <p className="text-[15px] text-white text-center font-poppins">
            Struktur Organisasi Kementerian Ekonomi Kreatif / Badan Ekonomi Kreatif Bontang
          </p>
        </div>
      </section>

      {/* Gambar Struktur */}
      <section className="w-full bg-white overflow-hidden py-6 flex justify-center">
        <img
          className="w-full max-w-[1240px] h-auto object-contain"
          src="https://media.istockphoto.com/id/1434499785/id/vektor/bagan-organisasi-perusahaan-dengan-ikon-avatar-bisnis-elemen-infografis-hierarki-bisnis.jpg?s=2048x2048&w=is&k=20&c=qlrnxu_sjN_qOnJf1ECMjx2e-B3i0BHJ13hpnu9SPBg="
          alt="Struktur Organisasi"
        />
      </section>
    </div>
  );
};

export default StrukturOrganisasi;
