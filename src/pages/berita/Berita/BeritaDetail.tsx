import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import newsData from "./berita.json";

type NewsItem = {
  id: number;
  title: string;
  date: string;
  thumbnail?: string;
  images: string[];
  descriptions: string[];
};

const BeritaDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsItem | null>(null);

  useEffect(() => {
    const found = (newsData as NewsItem[]).find((item) => item.id === Number(id));
    setNews(found || null);
  }, [id]);

  if (!news) return <p className="text-center mt-10">Berita tidak ditemukan</p>;

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-6 py-6 gap-4 border-b">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-700 hover:text-black transition">
          <ArrowLeft size={20} strokeWidth={2} />
          <span className="text-sm sm:text-base">Back</span>
        </button>
        <div className="flex flex-wrap items-center text-sm sm:text-base text-gray-700">
          <span>Berita</span>
          <span className="mx-2">/</span>
          <span className="truncate max-w-[200px] sm:max-w-[300px] font-medium">{news.title}</span>
          <span className="mx-2">/</span>
          <span className="font-semibold text-black">Detail</span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-2xl font-semibold leading-snug">{news.title}</h1>
        <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1">{news.date}</p>
      </div>

      {news.thumbnail && (
        <div className="max-w-[1107px] mx-auto px-4 md:px-6 mb-10">
          <img src={news.thumbnail} alt="Thumbnail" className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover rounded-xl shadow" />
          <div className="h-[2px] w-full bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 rounded-full mt-6" />
        </div>
      )}

      <div className="max-w-[1107px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 px-4 md:px-6">
        <div className="flex flex-col gap-2 sm:gap-6 items-center">
          <p className="text-sm sm:text-base text-justify">
            <span className="font-bold">{news.date}</span> - {news.descriptions[0]}
          </p>
          <img src={news.images[0]} alt="Image 1" className="w-full h-[220px] sm:h-[320px] md:h-[437px] object-cover rounded-xl" />
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          <p className="w-full md:w-[50%] text-sm sm:text-base text-justify">{news.descriptions[1]}</p>
          <img src={news.images[1]} alt="Image 2" className="w-full md:w-[50%] h-[200px] sm:h-[300px] md:h-[400px] object-cover rounded-xl" />
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 items-center pb-10">
          <p className="text-sm sm:text-base text-justify">{news.descriptions[2]}</p>
          <img src={news.images[2]} alt="Image 3" className="w-full h-[220px] sm:h-[320px] md:h-[437px] object-cover rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default BeritaDetail;
