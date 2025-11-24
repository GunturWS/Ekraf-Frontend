import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const BannerSlider = () => {
  const banners: { id: number; src: string }[] = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1754430544039-9da4dc746d2a?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1753920053405-33896b09e94b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1753454116483-417bbc0a975c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const isLarge = typeof window !== "undefined" && window.innerWidth >= 1024;

  return (
    <div className="relative w-full max-w-7xl mx-auto mb-12 overflow-hidden rounded-2xl">
      <img
        src={banners[currentIndex].src}
        alt={`Banner ${banners[currentIndex].id}`}
        className="w-full h-48 sm:h-72 md:h-[400px] lg:h-[500px] object-cover transition-all duration-700"
      />

      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 md:p-3 rounded-full transition"
      >
        <ChevronLeft size={isLarge ? 32 : 24} />
      </button>

      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 md:p-3 rounded-full transition"
      >
        <ChevronRight size={isLarge ? 32 : 24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentIndex ? "bg-white scale-110" : "bg-gray-400 hover:bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
