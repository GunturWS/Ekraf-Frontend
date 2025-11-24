import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { CardRagamEkraf } from "../../../components/beritacomponents/ragamekrafcomponents/CardRagamEkraf";
import ragamEkrafData from "./ragamEkraf.json";

type RagamItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail?: string;
};

const ITEMS_PER_PAGE = 6;

const RagamEkraf: React.FC = () => {
  const [ragamEkrafList, setRagamEkrafList] = useState<RagamItem[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.ceil(ragamEkrafData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData: RagamItem[] = (ragamEkrafData as RagamItem[]).slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    setRagamEkrafList(ragamEkrafData as RagamItem[]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-bold text-white">Ragam Ekraf Bontang</h1>
          <p className="text-[15px] text-white text-center">Informasi Ragam Ekraf Kemenekraf / Bekraf Republik Indonesia</p>
          <div className="w-full max-w-[600px] relative">
            <input
              type="text"
              placeholder="Cari berita..."
              className="w-full h-10 pl-10 pr-4 text-sm text-gray-700 bg-white border border-gray-300 rounded-full shadow-sm outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentData.map((ragamekraf, index) => (
          <CardRagamEkraf
            key={index}
            id={ragamekraf.id}
            thumbnail={ragamekraf.thumbnail || ""}
            title={ragamekraf.title}
            content={ragamekraf.content}
            date={ragamekraf.date}
          />
        ))}
      </section>

      <section className="flex justify-center items-center gap-2 mt-5 mb-5">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 ${
            currentPage === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
              : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
          }`}
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-all duration-300 ${
              currentPage === page
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
              : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
          }`}
        >
          ›
        </button>
      </section>
    </div>
  );
};

export default RagamEkraf;
