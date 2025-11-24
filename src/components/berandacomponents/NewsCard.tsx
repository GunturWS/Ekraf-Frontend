import { Link } from "react-router-dom";

type NewsCardProps = {
  id: string;
  title: string;
  subtitle?: string;
  content?: string;
  thumbnail: string;
};

export const NewsCard = ({ id, title, subtitle, content, thumbnail }: NewsCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md flex flex-col overflow-hidden hover:shadow-lg transition">
      <div className="h-48 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110"
        />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <h3 className="text-lg font-semibold truncate">{title}</h3>
        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        {content && <p className="text-sm text-gray-500 line-clamp-3">{content}</p>}

        <Link
          to={`/news/${id}`}
          className="text-center mt-2 px-4 py-2 bg-gray-800 text-white text-xs rounded-lg hover:bg-gray-700"
        >
          Baca Selengkapnya
        </Link>
      </div>
    </div>
  );
};
