import { Link } from "react-router-dom";

type AnnouncementCardProps = {
  id: string;
  title: string;
  date: string;
};

export const AnnouncementCard = ({ id, title, date }: AnnouncementCardProps) => {
  return (
    <Link to={`/announcement/${id}`} className="block">
      <div className="p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition">
        <p className="text-base font-medium line-clamp-2">{title}</p>
        <p className="text-sm text-gray-500 mt-2">{date}</p>
      </div>
    </Link>
  );
};
