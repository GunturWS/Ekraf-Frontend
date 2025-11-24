import React, { useState } from "react";
import { CardPromosi } from "../../../components/beritacomponents/promosicomponents/CardPromosi";
import promosiData from "./promosi.json";

const ITEMS_PER_PAGE = 6;

const Promosi: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.ceil(promosiData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = promosiData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-bold text-white">Promosi</h1>
          <p className="text-[15px] text-white text-center">Informasi Promosi Ekraf Bontang / Bekraf Republik Indonesia</p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {currentData.map((promo: any) => (
            <CardPromosi
              key={promo.id}
              id={promo.id}
              title={promo.title}
              content={promo.content}
              date={promo.date}
              thumbnail={promo.thumbnail}
            />
          ))}
        </div>
      </section>

      <div className="flex justify-center items-center gap-2 mt-5 mb-5">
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
      </div>
    </div>
  );
};

export default Promosi;
