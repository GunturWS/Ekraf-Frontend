type NewsletterCardProps = {
  title: string;
  date: string;
  thumbnail: string;
};

export const NewsletterCard = ({ title, date, thumbnail }: NewsletterCardProps) => {
  return (
    <div className="w-full bg-white rounded-xl shadow-md overflow-hidden flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{title}</h3>
      </div>
      <div className="h-40 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transform transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500">{date}</p>
      </div>
    </div>
  );
};
