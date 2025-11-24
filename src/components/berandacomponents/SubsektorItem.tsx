type SubsektorItemProps = {
  name: string;
  image: string;
};

export const SubsektorItem = ({ name, image }: SubsektorItemProps) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-28 h-28 rounded-full border-[10px] border-sky-400 bg-gray-200 flex items-center justify-center group overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-full transition-opacity duration-300 group-hover:opacity-0"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full">
          <span className="text-white text-sm font-semibold text-center px-2">{name}</span>
        </div>
      </div>
    </div>
  );
};
