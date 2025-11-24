import { Link } from "react-router-dom";

type CardPromosiProps = {
  id: string;
  title: string;
  date: string;
  content: string;
  thumbnail?: string;
};

export const CardPromosi = ({ id, title, date, content, thumbnail }: CardPromosiProps) => {
  return (
    <div className="w-full max-w-sm bg-white rounded-xl shadow-md overflow-hidden flex flex-col cursor-pointer">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-5 h-5 bg-blue-400 rounded-full shrink-0" />
        <div className="min-w-0">
          <h4 className="text-md font-semibold text-gray-900 line-clamp-1">{title}</h4>
          <p className="text-[13px] text-gray-500 truncate">{date}</p>
        </div>
      </div>
      <div className="h-[550px] bg-gray-200 overflow-hidden group">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex justify-center items-center h-full text-gray-400 text-sm">No Image</div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-sm text-gray-600 line-clamp-2">{content}</p>
        <div className="mt-4">
          <Link
            to={`/promosi/${id}`}
            className="inline-block px-5 py-2 bg-gray-800 text-white text-xs rounded-lg hover:bg-gray-700 transition"
          >
            Baca Selengkapnya
          </Link>
        </div>
      </div>
    </div>
  );
};
