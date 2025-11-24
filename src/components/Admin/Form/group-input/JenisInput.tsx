import { useState } from "react";

interface Jenis {
  id: string;
  name: string;
}

interface JenisInputProps {
  jenisList: Jenis[];
  placeholder?: string;
  onChange?: (jenisId: string) => void;
}

const JenisInput: React.FC<JenisInputProps> = ({
  jenisList,
  placeholder = "Pilih jenis berita",
  onChange,
}) => {
  const [selectedJenis, setSelectedJenis] = useState<string>("");

  const handleJenisChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newJenis = e.target.value;
    setSelectedJenis(newJenis);
    if (onChange) {
      onChange(newJenis);
    }
  };

  return (
    <select
      value={selectedJenis}
      onChange={handleJenisChange}
      className="
        h-11 w-full rounded-lg border border-gray-300 bg-white 
        py-3 px-4 text-sm text-gray-800 shadow-theme-xs 
        placeholder:text-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      "
    >
      <option value="">{placeholder}</option>
      {jenisList.map((jns) => (
        <option key={jns.id} value={jns.id} className="text-gray-800">
          {jns.name}
        </option>
      ))}
    </select>
  );
};

export default JenisInput;
