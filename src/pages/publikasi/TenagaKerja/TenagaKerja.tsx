import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { CardTenagaKerja } from "../../../components/publikasicomponents/tenagakerjacomponents/CardTenagaKerja";
import tenagakerjadata from "./TenangaKerja.json";

type TenagaKerjaItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail: string;
};

const ITEMS_PER_PAGE = 6;

const TenagaKerja: React.FC = () => {
  const [tenagaKerjaList, setTenagaKerjaList] = useState<TenagaKerjaItem[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.ceil(
    (tenagakerjadata as unknown as TenagaKerjaItem[]).length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = (tenagakerjadata as unknown as TenagaKerjaItem[]).slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    setTenagaKerjaList(tenagakerjadata as unknown as TenagaKerjaItem[]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-bold text-white">TENAGA KERJA</h1>
          <p className="text-[15px] text-white text-center">
            Seputar Informasi Tenaga Kerja Kemenekraf / Bekraf Republik Indonesia
          </p>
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

      <section className="max-w-[1280px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {currentData.map((news) => (
            <CardTenagaKerja
              key={news.id}
              id={news.id}
              title={news.title}
              content={news.content}
              date={news.date}
              image={news.thumbnail}
            />
          ))}
        </div>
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

export default TenagaKerja;
