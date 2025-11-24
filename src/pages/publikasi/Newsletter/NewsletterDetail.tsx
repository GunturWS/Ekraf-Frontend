import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileDown, FileText } from "lucide-react";
import newsletterData from "./newsletter.json";

type NewsletterItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail: string;
  pdf: string; // URL/path to the attached PDF
};

const NewsletterDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [newsletter, setNewsletter] = useState<NewsletterItem | null>(null);

  useEffect(() => {
    const found = (newsletterData as unknown as NewsletterItem[]).find((item) => item.id === Number(id));
    setNewsletter(found || null);
  }, [id]);

  if (!newsletter) {
    return <p className="text-center mt-10">Newsletter tidak ditemukan</p>;
  }

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-6 py-6 gap-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-800 hover:text-black transition">
          <ArrowLeft size={20} strokeWidth={2} />
          <span className="text-base sm:text-lg">Back</span>
        </button>
        <div className="flex flex-wrap items-center text-sm sm:text-base text-black">
          <span>Berita</span>
          <span className="mx-2">/</span>
          <span className="truncate max-w-[200px] md:max-w-[300px]">{newsletter.title}</span>
          <span className="mx-2">/</span>
          <span className="font-semibold">Details</span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold">{newsletter.title}</h1>
        <p className="text-sm text-gray-600 mt-1">{newsletter.date}</p>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 px-4">
        <div className="w-full md:w-1/3">
          <img src={newsletter.thumbnail} alt={newsletter.title} className="w-full h-[400px] object-cover rounded-lg" />
        </div>
        <div className="w-full md:w-2/3 text-justify text-black text-base leading-relaxed">
          <p>{newsletter.content}</p>
        </div>
      </div>

      {newsletter.pdf && (
        <>
          <div className="max-w-6xl mx-auto mt-16 px-4">
            <h2 className="text-xl font-semibold text-black">Lampiran</h2>
          </div>
          <div className="max-w-6xl mx-auto mt-6 bg-white rounded-lg shadow-md p-6 flex items-center justify-between gap-4 px-4">
            <FileText size={36} className="text-red-500" />
            <div className="flex-1">
              <p className="text-gray-500 text-sm">{newsletter.date}</p>
              <p className="text-black text-base font-semibold">{newsletter.title}</p>
            </div>
            <a href={newsletter.pdf} download className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition text-sm">
              <FileDown size={16} /> Unduh
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default NewsletterDetail;
