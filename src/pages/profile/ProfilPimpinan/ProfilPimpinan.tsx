import { CardProfilPimpinan } from "../../../components/profilcomponents/profilpimpinancomponents/CardProfilPimpinan";
import profilpimpinandata from "./profilPimpinan.json";

type Leader = {
  img: string;
  name: string;
  role: string;
};

type ProfilPimpinanJSON = {
  pimpinan: Leader[];
  sekretariat: Leader[];
  deputi: Leader[];
  stafAhli: Leader[];
  inspektorat: Leader[];
};

const ProfilPimpinan: React.FC = () => {
  const data = profilpimpinandata as ProfilPimpinanJSON;
  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* Header */}
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-12 pb-8 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4 text-center">
          <h1 className="text-3xl font-bold text-white">PROFIL PEMIMPIN</h1>
          <p className="text-[15px] text-white">
            Profil Pemimpin Kementerian Ekonomi Kreatif / Badan Ekonomi Kreatif Bontang
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto mb-16 px-4">
        {/* Pimpinan */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-3">PIMPINAN</h2>
          <p className="text-gray-700 mb-8">
            Kementerian Ekonomi Kreatif dipimpin oleh seorang
            <p>Menteri dan dibantu seorang Wakil Menteri.</p>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {data.pimpinan.map((p, idx) => (
              <div key={idx} className="w-[260px]">
                <CardProfilPimpinan {...p} />
              </div>
            ))}
          </div>
        </section>

        {/* Sekretariat */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-3">SEKRETARIAT</h2>
          <p className="text-gray-700 mb-8">
            Kementerian Ekonomi Kreatif dipimpin oleh seorang
            <p>Menteri dan dibantu seorang Wakil Menteri.</p>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {data.sekretariat.map((s, idx) => (
              <div key={idx} className="w-[260px]">
                <CardProfilPimpinan {...s} />
              </div>
            ))}
          </div>
        </section>

        {/* Deputi */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-3">DEPUTI</h2>
          <p className="text-gray-700 mb-8">
            Kementerian Ekonomi Kreatif dipimpin oleh seorang
            <p>Menteri dan dibantu seorang Wakil Menteri.</p>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {data.deputi.map((d, idx) => (
              <div key={idx} className="w-[260px]">
                <CardProfilPimpinan {...d} />
              </div>
            ))}
          </div>
        </section>

        {/* Staf Ahli */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-3">STAF AHLI</h2>
          <p className="text-gray-700 mb-8">
            Kementerian Ekonomi Kreatif dipimpin oleh seorang
            <p>Menteri dan dibantu seorang Wakil Menteri.</p>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {data.stafAhli.map((st, idx) => (
              <div key={idx} className="w-[260px]">
                <CardProfilPimpinan {...st} />
              </div>
            ))}
          </div>
        </section>

        {/* Inspektorat */}
        <section>
          <h2 className="text-2xl font-bold mb-3">INSPEKTORAT</h2>
          <p className="text-gray-700 mb-8">
            Kementerian Ekonomi Kreatif dipimpin oleh seorang
            <p>Menteri dan dibantu seorang Wakil Menteri.</p>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {data.inspektorat.map((i, idx) => (
              <div key={idx} className="w-[260px]">
                <CardProfilPimpinan {...i} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProfilPimpinan;
