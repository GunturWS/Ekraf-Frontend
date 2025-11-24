import React from "react";
import uupem from "./uupem.json";
import { LawPemTable } from "../../../components/produkcomponents/LawPemTable";

const PeraturanPem: React.FC = () => {
  const handleDownload = (id: string) => {
    const row = (uupem as Array<{ id: number; fileUrl?: string }>).find(
      (r) => String(r.id) === id
    );
    if (row?.fileUrl) window.open(row.fileUrl, "_blank");
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-bold text-white">PERATURAN PEMERINTAH</h1>
          <p className="text-[15px] text-white text-center">
            Informasi Peraturan Pemerintah Kemenekraf / Bekraf Republik Indonesia            
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 py-8">
        <div className=" gap-6">
          <LawPemTable data={uupem as any} onDownload={handleDownload} />
        </div>
      </section>
    </div>
  );
};

export default PeraturanPem;
