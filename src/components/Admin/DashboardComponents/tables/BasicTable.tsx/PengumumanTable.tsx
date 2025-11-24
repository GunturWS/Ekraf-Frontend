import { useState } from "react";
import { FileText, FileDown } from "lucide-react";

interface Attachment {
  name: string;
  type: string;
  url: string;
}

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail: string;
  status: "Published" | "Non Published";
  attachments: Attachment[];
  details: string[];
  author: string;
}

const tableData: Announcement[] = [
  {
    id: 1,
    title: "Pengumuman Hasil Akhir Seleksi Pascasanggah Pengadaan CPNS Kemenparekraf Tahun 2024",
    content:
      "Kementerian Pariwisata dan Ekonomi Kreatif RI membuka kesempatan bagi pelaku usaha kreatif untuk mengikuti program bantuan pemerintah tahun 2025.",
    date: "Senin, 18 Agustus 2025",
    thumbnail: "https://placehold.co/600x400?text=Pengumuman+1",
    status: "Published",
    attachments: [
      {
        name: "Dokumen Pengumuman Seleksi 1",
        type: "pdf",
        url: "#",
      },
      {
        name: "Dokumen Pengumuman Seleksi 2",
        type: "pdf",
        url: "#",
      },
      {
        name: "Lampiran Tambahan",
        type: "docx",
        url: "#",
      },
    ],
    details: [
      "Pendaftaran dibuka mulai 20 Agustus 2025 hingga 30 September 2025.",
      "Peserta wajib melampirkan proposal usaha kreatif yang sedang dijalankan.",
      "Informasi lebih lanjut dapat diakses melalui laman resmi Kemenparekraf.",
    ],
    author: "Jane Smith",
  },
  {
    id: 2,
    title: "Pengumuman Workshop Nasional Ekonomi Kreatif",
    content:
      "Kemenparekraf akan menyelenggarakan workshop nasional bertema 'Inovasi Digital dalam Ekonomi Kreatif'.",
    date: "Selasa, 19 Agustus 2025",
    thumbnail: "https://placehold.co/600x400?text=Pengumuman+2",
    status: "Non Published",
    attachments: [],
    details: [
      "Workshop akan dilaksanakan secara hybrid (online dan offline).",
      "Peserta offline terbatas hanya 200 orang dengan prioritas UMKM kreatif.",
      "Pendaftaran online dibuka mulai 21 Agustus 2025.",
    ],
    author: "Jane Smith",
  },
];

export default function PengumumanTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<Announcement | null>(null);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(tableData.length / itemsPerPage);

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  const currentData = tableData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const statusBadge = (status: Announcement["status"]) => {
    if (status === "Published") {
      return (
        <span className="px-2 py-0.5 text-[10px] rounded-md font-semibold bg-green-100 text-green-700 border border-green-200">
          Published
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 text-[10px] rounded-md font-semibold bg-gray-100 text-gray-600 border border-gray-200">
        Non Published
      </span>
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm text-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-50">
            <tr>
              {["No", "Thumbnail", "Title", "Content", "author", "Date", "Status", "Actions"].map(
                (col) => (
                  <th
                    key={col}
                    className="px-3 py-2 text-left font-semibold text-gray-600 whitespace-nowrap"
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentData.map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50 transition">
                <td className="px-3 py-2 text-gray-700 align-middle">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                <td className="px-3 py-2 align-middle">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-12 h-12 object-cover rounded-md mx-auto"
                  />
                </td>
                <td className="px-3 py-2 text-gray-700 align-middle max-w-[120px] break-words">
                  <p className="line-clamp-1"> {item.title}</p>
                </td>
                <td className="px-3 py-2 text-gray-500 align-middle max-w-[180px] break-words">
                  <p className="line-clamp-1">{item.content}</p>
                </td>

                <td className="px-3 py-2 text-gray-700 align-middle max-w-[120px] break-words">
                  {item.author || "-"}
                </td>
                <td className="px-3 py-2 text-gray-700 align-middle whitespace-nowrap">
                  {item.date}
                </td>
                <td className="px-3 py-2 align-middle">
                  <span
                    className={`px-2.5 py-1 inline-flex items-center justify-center rounded-full text-[11px] font-medium tracking-wide ${
                      item.status === "Published"
                        ? "bg-green-100 text-green-700 border border-green-300"
                        : "bg-red-100 text-red-700 border border-red-300"
                    }`}
                  >
                    <p className="line-clamp-1">{item.status}</p>
                  </span>
                </td>

                <td className="px-3 py-2 align-middle">
                  <div className="flex gap-1">
                    <button
                      className="px-2 py-1 rounded text-[10px] bg-blue-500 text-white hover:bg-blue-600"
                      onClick={() => setSelected(item)}
                    >
                      View
                    </button>
                    <button className="px-2 py-1 rounded text-[10px] bg-green-500 text-white hover:bg-green-600">
                      Edit
                    </button>
                    <button className="px-2 py-1 rounded text-[10px] bg-red-500 text-white hover:bg-red-600">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-1 p-2">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`w-7 h-7 flex items-center justify-center rounded-full text-xs transition ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-100 text-blue-700 hover:bg-blue-200"
          }`}
        >
          ←
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-7 h-7 rounded-full text-xs font-medium transition ${
              currentPage === i + 1
                ? "bg-blue-500 text-white shadow-md"
                : "bg-blue-100 text-blue-700 hover:bg-blue-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`w-7 h-7 flex items-center justify-center rounded-full text-xs transition ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-100 text-blue-700 hover:bg-blue-200"
          }`}
        >
          →
        </button>
      </div>

      {/* Modal */}
      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{selected.title}</h3>
            <p className="text-gray-500 mb-4 text-sm">{selected.date}</p>
            <img
              src={selected.thumbnail}
              alt={selected.title}
              className="w-full h-52 object-cover rounded-lg mb-4"
            />

            <div className="space-y-3 text-gray-700 text-sm">
              <p>{selected.content}</p>

              {/* Author */}
              <p className="text-gray-600">
                <span className="font-semibold text-gray-800">Author:</span> {selected.author}
              </p>

              <h4 className="font-semibold text-gray-800 mt-4">Detail Pengumuman:</h4>
              <ul className="list-disc pl-6 space-y-1">
                {selected.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>

              {selected.attachments.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Lampiran:</h4>
                  <div className="flex flex-col gap-2">
                    {selected.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2 border rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <FileText
                            size={20}
                            className={
                              file.type === "pdf"
                                ? "text-red-500"
                                : file.type.includes("doc")
                                ? "text-blue-500"
                                : "text-gray-500"
                            }
                          />
                          <span className="text-sm font-medium text-gray-700">{file.name}</span>
                        </div>
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-2 py-1 rounded-md text-xs bg-blue-600 text-white hover:bg-blue-700"
                        >
                          <FileDown size={14} /> Unduh
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-4">
              <button
                className="px-3 py-1.5 rounded-md bg-red-500 text-white hover:bg-red-600 text-sm"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
