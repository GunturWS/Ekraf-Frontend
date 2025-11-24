import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import promosiData from "./promosi.json";
import { ArrowLeft } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

interface PromoItem {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail?: string;
}

const PromosiDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [promotion, setPromotion] = useState<PromoItem | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const found = (promosiData as PromoItem[]).find((item) => item.id === Number(id));
    setPromotion(found || null);
  }, [id]);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!promotion) {
    return <p className="mt-10 text-center">Berita tidak ditemukan</p>;
  }

  const maxLength = 1050;
  const isLongText = !isDesktop && promotion.content.length > maxLength;

  const displayedText = isDesktop || isExpanded || !isLongText
    ? promotion.content
    : promotion.content.slice(0, maxLength) + "...";

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-6 py-6 gap-4 border-b">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-700 hover:text-black transition">
          <ArrowLeft size={20} strokeWidth={2} />
          <span className="text-sm sm:text-base">Back</span>
        </button>
        <div className="flex flex-wrap items-center text-sm sm:text-base text-gray-700">
          <span>Promosi</span>
          <span className="mx-2">/</span>
          <span className="truncate max-w-[200px] sm:max-w-[300px] font-medium">{promotion.title}</span>
          <span className="mx-2">/</span>
          <span className="font-semibold text-black">Detail</span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 py-10 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-3xl font-bold text-gray-900 leading-tight tracking-tight">
          {promotion.title}
        </h1>
        <div className="mt-3 flex items-center justify-center gap-2 text-gray-500 text-sm md:text-base">
          <span className="w-8 h-[2px] bg-gray-300 rounded"></span>
          <p>{promotion.date}</p>
          <span className="w-8 h-[2px] bg-gray-300 rounded"></span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 flex flex-col md:flex-row gap-10 mb-5">
        <img className="w-full md:w-[456px] h-[400px] md:h-[645px] object-cover rounded-lg shadow" src={promotion.thumbnail} alt={promotion.title} />
        <div className="flex-1 flex flex-col justify-between">
          <div className="text-justify text-gray-800 text-base leading-relaxed relative">
            {displayedText}
            {!isDesktop && isLongText && (
              <button onClick={() => setIsExpanded(!isExpanded)} className="block mt-3 text-blue-600 hover:text-blue-800 font-medium transition">
                {isExpanded ? "Tampilkan lebih sedikit" : "Baca selengkapnya"}
              </button>
            )}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-gray-900 text-lg font-semibold italic">Social Media :</span>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-pink-500 hover:bg-pink-600 text-white transition">
                <FaInstagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition">
                <FaFacebookF size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromosiDetail;
