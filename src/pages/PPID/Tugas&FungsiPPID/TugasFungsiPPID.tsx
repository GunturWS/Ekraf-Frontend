import { Accordion } from "../../../components/tugas&fungsicomponents/Accordion";
import accordionData from "./TugasFungsiPPID.json";

type AccordionItem = { title: string; items: string[] };

export const TugasFungsiPPID: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-12 pb-8 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Tugas & Fungsi PPID</h1>
          <p className="text-sm sm:text-base text-white text-center max-w-2xl">
            Dibawah ini terdapat tingkatan dan fungsi PPID yaitu Atasan PPID, PPID Tingkat 1, PPID
            Utama, dan Pelayanan Informasi
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols- gap-6">
          {(accordionData as unknown as AccordionItem[]).map((item, idx) => (
            <Accordion key={idx} title={item.title} items={item.items} />
          ))}
        </div>
      </section>
    </main>
  );
};
