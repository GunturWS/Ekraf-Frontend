import React from "react";
import { Link } from "react-router-dom";

export type PromosiCardProps = {
  id: string;
  title: string;
  date: string;
  content: string;
  thumbnail?: string;
};

export const PromosiCard = ({ id, title, date, content, thumbnail }: PromosiCardProps) => {
  return (
    <Link to={`/promosi/${id}`} className="block w-full max-w-sm">
      <div className="flex flex-col overflow-hidden transition-transform duration-300 bg-white shadow-md cursor-pointer rounded-xl hover:scale-105 hover:shadow-lg">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 bg-blue-400 rounded-full shrink-0" />
          <div className="min-w-0">
            <h4 className="text-lg font-semibold text-gray-900 line-clamp-1">{title}</h4>
            <p className="text-sm text-gray-500 truncate">{date}</p>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="bg-gray-200 h-60">
          {thumbnail ? (
            <img src={thumbnail} alt={title} className="object-cover w-full h-full" />
          ) : (
            <div className="flex items-center justify-center h-full text-sm text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-grow p-4">
          <p className="flex-grow text-sm text-gray-600 line-clamp-2">{content}</p>

          {/* Footer */}
          <div className="flex justify-end mt-4">
            <button className="px-3 py-2 text-xs text-white transition bg-gray-800 rounded-lg hover:bg-gray-700">
              Selengkapnya
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
