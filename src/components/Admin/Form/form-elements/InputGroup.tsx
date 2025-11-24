import ComponentCard from "../../common/ComponentCard";
import Label from "../Label";
import Input from "../input/InputField";
import { EnvelopeIcon } from "../../icons";
import KategoriInput from "../group-input/KategoriInput";
import JenisInput from "../group-input/JenisInput";

export default function InputGroup() {
  const categories = [
    { id: "1", name: "Politik" },
    { id: "2", name: "Ekonomi" },
    { id: "3", name: "Teknologi" },
    { id: "4", name: "Olahraga" },
  ];

  const jenisBerita = [
    { id: "1", name: "Breaking News" },
    { id: "2", name: "Opini" },
    { id: "3", name: "Feature" },
    { id: "4", name: "Investigasi" },
  ];

  return (
    <ComponentCard title="Jenis & Kategori Berita">
      <div className="space-y-6">
        {/* Jenis */}
        <div>
          <Label>Jenis Berita</Label>
          <JenisInput
            jenisList={jenisBerita}
            placeholder="Pilih jenis berita"
            onChange={(id) => console.log("Jenis berita terpilih:", id)}
          />
        </div>
        <div>
          <Label>Kategori Berita</Label>
          <KategoriInput
            categories={categories}
            placeholder="Pilih kategori berita"
            onChange={(id) => console.log("Kategori terpilih:", id)}
          />
        </div>
      </div>
    </ComponentCard>
  );
}
