import React from "react";

type Props = {
  img: string;
  name: string;
  role: string;
};

export const CardProfilPimpinan: React.FC<Props> = ({ img, name, role }) => (
  <div className="rounded-xl shadow-md overflow-hidden flex flex-col h-full">
    <img src={img} alt={name} className="w-full h-[300px] md:h-[400px] object-cover" />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg md:text-xl font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{role}</p>
    </div>
  </div>
);

export default CardProfilPimpinan;
