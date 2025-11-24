import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ragamEkrafData from "./ragamEkraf.json";

type RagamDetail = {
  id: number;
  title: string;
  date: string;
  thumbnail?: string;
  images: string[];
  descriptions: string[];
};

const RagamEkrafDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ragamEkraf, setRagamEkraf] = useState<RagamDetail | null>(null);

  useEffect(() => {
    const found = (ragamEkrafData as RagamDetail[]).find((item) => item.id === Number(id));
    setRagamEkraf(found || null);
  }, [id]);

  if (!ragamEkraf) return <p className="text-center mt-10">Berita tidak ditemukan</p>;

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-6 py-6 gap-4 border-b">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-700 hover:text-black transition">
          <ArrowLeft size={20} strokeWidth={2} />
          <span className="text-sm sm:text-base">Back</span>
        </button>
        <div className="flex flex-wrap items-center text-sm sm:text-base text-gray-700">
          <span>Ragam Ekraf</span>
          <span className="mx-2">/</span>
          <span className="truncate max-w-[200px] sm:max-w-[300px] font-medium">{ragamEkraf.title}</span>
          <span className="mx-2">/</span>
          <span className="font-semibold text-black">Detail</span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 mb-8 mt-4">
        <h1 className="text-2xl sm:text-3xl md:text-2xl font-semibold leading-snug">{ragamEkraf.title}</h1>
        <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1">{ragamEkraf.date}</p>
      </div>

      {ragamEkraf.thumbnail && (
        <div className="max-w-[1107px] mx-auto px-4 md:px-6 mb-10">
          <img src={ragamEkraf.thumbnail} alt="Thumbnail" className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover rounded-xl shadow" />
          <div className="h-[2px] w-full bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 rounded-full mt-6" />
        </div>
      )}

      <div className="max-w-[1107px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-5 px-4 md:px-6">
        <div className="flex flex-col gap-2 sm:gap-6 items-center">
          <p className="text-sm sm:text-base text-justify">
            <span className="font-bold">{ragamEkraf.date}</span> - {ragamEkraf.descriptions[0]}
          </p>
          <img src={ragamEkraf.images[0]} alt="Image 1" className="w-full h-[220px] sm:h-[320px] md:h-[437px] object-cover rounded-xl" />
        </div>

        <div className="flex flex-col gap-2 sm:gap-6 items-center">
          <p className="text-sm sm:text-base text-justify">{ragamEkraf.descriptions[1]}</p>
          <img src={ragamEkraf.images[1]} alt="Image 2" className="w-full h-[220px] sm:h-[320px] md:h-[437px] object-cover rounded-xl" />
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 items-center pb-10">
          <p className="text-sm sm:text-base text-justify">{ragamEkraf.descriptions[2]}</p>
          <img src={ragamEkraf.images[2]} alt="Image 3" className="w-full h-[220px] sm:h-[320px] md:h-[437px] object-cover rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default RagamEkrafDetail;
