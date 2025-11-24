import { AnnouncementCard } from "../components/berandacomponents/AnnouncementCard";
import { BannerSlider } from "../components/berandacomponents/BannerSlider";
import { NewsCard } from "../components/berandacomponents/NewsCard";
import { NewsletterCard } from "../components/berandacomponents/NewsletterCard";
import { SubsektorItem } from "../components/berandacomponents/SubsektorItem";
import newsletterData from "../pages/publikasi/Newsletter/newsletter.json";
import newsData from "../pages/berita/Berita/berita.json";
import announcementData from "../pages/berita/Pengumuman/pengumuman.json";
import { Link } from "react-router-dom";
import { PromosiCard } from "../components/berandacomponents/PromosiCard";
import promosiData from "../pages/berita/promosi/promosi.json";

import aplikasiImage from "../assets/sektor-ekraf/aplikasi.jpg";
import penerbitanImage from "../assets/sektor-ekraf/penerbitan.jpg";
import gameImage from "../assets/sektor-ekraf/game-development.jpg";
import arsitekturImage from "../assets/sektor-ekraf/arsitektur.jpg";
import desainInteriorImage from "../assets/sektor-ekraf/desain-interior.jpg";
import musikImage from "../assets/sektor-ekraf/musik.jpg";
import seniRupaImage from "../assets/sektor-ekraf/seni-rupa.jpg";
import desainProdukImage from "../assets/sektor-ekraf/desain-produk.jpg";
import fashionImage from "../assets/sektor-ekraf/fashion.jpg";
import kulinerImage from "../assets/sektor-ekraf/kuliner.jpg";
import filmImage from "../assets/sektor-ekraf/film.jpg";
import fotografiImage from "../assets/sektor-ekraf/fotografi.jpg"; 
import kriyaImage from "../assets/sektor-ekraf/kriya.jpg";
import tvDanRadioImage from "../assets/sektor-ekraf/tv-radio.jpg";
import periklananImage from "../assets/sektor-ekraf/periklanan.jpg";
import seniPertunjukanImage from "../assets/sektor-ekraf/seni-pertunjukan.jpg";
import desainKomunikasiVisualImage from "../assets/sektor-ekraf/dkv.jpg";

interface Subsektor {
  id: number;
  name: string;
  image: string;
}

const subsektorList: Subsektor[] = [
  { id: 1, name: "Aplikasi", image: aplikasiImage },
  { id: 2, name: "Penerbitan", image: penerbitanImage },
  { id: 3, name: "Seni Pertunjukan", image: seniPertunjukanImage },
  { id: 4, name: "Periklanan", image: periklananImage },
  { id: 5, name: "Arsitektur", image: arsitekturImage },
  { id: 6, name: "TV & Radio", image: tvDanRadioImage },
  { id: 7, name: "Desain Komunikasi Visual", image: desainKomunikasiVisualImage },
  { id: 8, name: "Fotografi", image: fotografiImage },
  { id: 9, name: "Film, Animasi & Video", image: filmImage },
  { id: 10, name: "Kuliner", image: kulinerImage },
  { id: 11, name: "Fashion", image: fashionImage },
  { id: 12, name: "Desain Produk", image: desainProdukImage },
  { id: 13, name: "Seni Rupa", image: seniRupaImage },
  { id: 14, name: "Musik", image: musikImage },
  { id: 15, name: "Desain Interior", image: desainInteriorImage },
  { id: 16, name: "Kriya", image: kriyaImage },
  { id: 17, name: "Game", image: gameImage },
];

const SectionSeparator: React.FC = () => (
  <div className="h-[2px] w-full bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 rounded-full my-16" />
);

const Beranda: React.FC = () => {
  return (
    <div className="px-6 py-10 mx-auto bg-white max-w-7xl">
      {/* Banner */}
      <div className="mb-12">
        <BannerSlider />
      </div>

      <SectionSeparator />

      {/* Berita & Pengumuman */}
      <div className="grid grid-cols-1 gap-10 mb-16 lg:grid-cols-3">
        {/* Berita */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <h2 className="text-2xl font-bold">Berita dan Features Ekonomi Kreatif</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {newsData.slice(0, 2).map((item: any) => (
              <NewsCard key={item.id} {...item} />
            ))}
          </div>
          <Link
            to="/news"
            className="px-4 py-2 text-xs text-white bg-gray-800 rounded-lg hover:bg-gray-700 w-fit"
          >
            Lihat Semua Berita
          </Link>
        </div>

        {/* Pengumuman */}
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold">Pengumuman</h2>
          <div className="flex flex-col gap-4">
            {announcementData.slice(0, 2).map((item: any) => (
              <AnnouncementCard key={item.id} {...item} />
            ))}
          </div>
          <Link
            to="/announcement"
            className="px-4 py-2 text-xs text-white bg-gray-800 rounded-lg hover:bg-gray-700 w-fit"
          >
            Lihat Semua Pengumuman
          </Link>
        </div>
      </div>

      <SectionSeparator />

      {/* Subsektor */}
      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-bold">
          {subsektorList?.length || 0} Subsektor Ekonomi Kreatif
        </h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9">
          {subsektorList.map((item) => (
            <SubsektorItem key={item.id} {...item} />
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* Newsletter */}
      <section className="mb-10">
        <h2 className="mb-8 text-2xl font-bold">Newsletter</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {newsletterData.slice(0, 4).map((item: any) => (
            <NewsletterCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      <Link
        to="/publisher/newsletter"
        className="px-4 py-2 text-xs text-white bg-gray-800 rounded-lg hover:bg-gray-700 w-fit"
      >
        Lihat Semua Berita
      </Link>

      <SectionSeparator />

      {/* Promosi */}
      <section className="mb-10">
        <h2 className="mb-8 text-2xl font-bold">Promosi</h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {promosiData.slice(0, 3).map((item: any) => (
            <PromosiCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      <Link
        to="/promosi"
        className="px-4 py-2 text-xs text-white bg-gray-800 rounded-lg hover:bg-gray-700 w-fit"
      >
        Lihat Semua Promosi
      </Link>
    </div>
  );
};

export default Beranda;
