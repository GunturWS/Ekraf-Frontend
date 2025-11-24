import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, FileText, FileDown } from "lucide-react";
import tenagakerjadata from "./TenangaKerja.json";

type Attachment = { name: string; url: string; type: string };
type TenagaKerjaItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail?: string;
  attachments?: Attachment[];
};

const TenagaKerjaDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tenagaKerja, setTenagaKerja] = useState<TenagaKerjaItem | null>(null);

  useEffect(() => {
    const found = (tenagakerjadata as unknown as TenagaKerjaItem[]).find(
      (item) => item.id === Number(id)
    );
    setTenagaKerja(found || null);
  }, [id]);

  if (!tenagaKerja) return <p className="text-center mt-10">Berita tidak ditemukan</p>;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-4 md:px-6 py-6 gap-4 border-b">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-black transition"
        >
          <ArrowLeft size={20} strokeWidth={2} />
          <span className="text-sm sm:text-base">Back</span>
        </button>

        <div className="flex flex-wrap items-center text-sm sm:text-base text-gray-700">
          <span>Pengumuman</span>
          <span className="mx-2">/</span>
          <span className="truncate max-w-[200px] sm:max-w-[300px] font-medium">
            {tenagaKerja.title}
          </span>
          <span className="mx-2">/</span>
          <span className="font-semibold text-black">Detail</span>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-6 py-6 mb-8">
        <h1 className="text-xl  sm:text-3xl md:text-2xl font-semibold leading-snug">
          {tenagaKerja.title}
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1">{tenagaKerja.date}</p>
      </div>

      <div className="max-w-[1107px] mx-auto px-4 md:px-6 mb-12">
        {tenagaKerja.thumbnail && (
          <img
            src={tenagaKerja.thumbnail}
            alt="Thumbnail"
            className="w-full h-[200px] sm:h-[300px] md:h-[400px] object-cover rounded-xl shadow mb-6"
          />
        )}
        <p className="text-sm sm:text-base text-justify leading-relaxed">
          <span className="font-bold">{tenagaKerja.date}</span> - {tenagaKerja.content}
        </p>
        <div className="h-[2px] w-full bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 rounded-full mt-6" />
      </div>

      {tenagaKerja.attachments && tenagaKerja.attachments.length > 0 && (
        <div className="max-w-[1107px] mx-auto px-4 md:px-6 mb-16">
          <h2 className="text-xl font-semibold mb-4">Lampiran</h2>
          <div className="flex flex-col gap-4">
            {tenagaKerja.attachments.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm"
              >
                <div className="flex items-center gap-4">
                  {file.type === "pdf" ? (
                    <FileText size={36} className="text-red-500" />
                  ) : file.type === "docx" ? (
                    <FileText size={36} className="text-blue-500" />
                  ) : (
                    <FileText size={36} className="text-gray-500" />
                  )}

                  <div>
                    <p className="text-sm text-gray-500">{tenagaKerja.date}</p>
                    <p className="text-base font-semibold line-clamp-2">{file.name}</p>
                  </div>
                </div>

                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition text-sm"
                >
                  <FileDown size={16} /> Unduh
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TenagaKerjaDetail;
