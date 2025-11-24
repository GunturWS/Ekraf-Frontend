import { useState } from "react";

interface Category {
  id: string;
  name: string;
}

interface KategoriInputProps {
  categories: Category[];
  placeholder?: string;
  onChange?: (categoryId: string) => void;
}

const KategoriInput: React.FC<KategoriInputProps> = ({
  categories,
  placeholder = "Pilih kategori berita",
  onChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    setSelectedCategory(newCategory);
    if (onChange) {
      onChange(newCategory);
    }
  };

  return (
    <select
      value={selectedCategory}
      onChange={handleCategoryChange}
      className="
        h-11 w-full rounded-lg border border-gray-300 bg-white 
        py-3 px-4 text-sm text-gray-800 shadow-theme-xs 
        placeholder:text-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      "
    >
      <option value="">{placeholder}</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id} className="text-gray-800">
          {cat.name}
        </option>
      ))}
    </select>
  );
};

export default KategoriInput;
