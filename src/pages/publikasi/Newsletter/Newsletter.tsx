import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { CardNewsletter } from "../../../components/publikasicomponents/newslettercomponents/CardNewsletter";
import newsletterData from "./newsletter.json";

type NewsletterItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail?: string;
};

const Newsletter: React.FC = () => {
  const [newsletterList, setNewsletterList] = useState<NewsletterItem[]>([]);

  useEffect(() => {
    setNewsletterList(newsletterData as NewsletterItem[]);
  }, []);

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <section className="w-full bg-gradient-to-br from-[#004E7E] to-[#008DE4] pt-10 pb-6 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-3 px-4">
          <h1 className="text-3xl font-semibold text-white font-poppins">Newsletter</h1>
          <p className="text-[15px] text-white text-center">Informasi Newsletter Kemenekraf / Bekraf Republik Indonesia</p>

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
          {newsletterList.map((item) => (
            <CardNewsletter key={item.id} id={item.id} title={item.title} content={item.content} date={item.date} image={item.thumbnail || ""} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Newsletter;
