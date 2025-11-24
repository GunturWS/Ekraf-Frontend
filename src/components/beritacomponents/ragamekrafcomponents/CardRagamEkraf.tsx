import { Link } from "react-router-dom";
import authorImg from "../../../assets/authorimg.png";

type CardRagamEkrafProps = {
  id: string | number;
  thumbnail: string;
  title: string;
  content: string;
  date: string;
};

export const CardRagamEkraf = ({ id, thumbnail, title, content, date }: CardRagamEkrafProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 flex flex-col lg:flex-row gap-4 hover:shadow-lg transition">
      <img src={thumbnail} alt={title} className="w-full h-48 lg:w-40 lg:h-40 object-cover rounded-lg" />
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-gray-900 line-clamp-2">{title}</h3>
          <p className="text-base md:text-sm text-gray-600 mt-2 line-clamp-3 lg:line-clamp-2 text-justify">{content}</p>
          <p className="text-xs md:text-md text-gray-500 mt-3 italic">{date}</p>
        </div>
        <div className="flex items-center justify-between mt-4 lg:mt-3">
          <div className="flex items-center gap-2">
            <img src={authorImg} alt="Ekraf Bontang" className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover" />
            <span className="text-xs md:text-sm font-semibold text-gray-900">Ekraf Bontang</span>
          </div>
          <Link to={`/ragam-ekraf/${String(id)}`} className="px-3 py-2 md:px-4 md:py-2 bg-gray-800 text-white text-xs md:text-sm rounded-lg hover:bg-gray-900 transition">
            Selengkapnya
          </Link>
        </div>
      </div>
    </div>
  );
};
