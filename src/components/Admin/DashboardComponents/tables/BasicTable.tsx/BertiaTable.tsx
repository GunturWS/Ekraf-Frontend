import { useState } from "react";

interface News {
  id: number;
  title: string;
  content: string;
  date: string;
  thumbnail: string;
  images: string[];
  descriptions: string[];
  status: "Published" | "Non Published";
  author?: string;
}

// Data dari JSON kamu + tambahan status & author default
const tableData: News[] = [
  {
    id: 1,
    title: "Lorem Ipsum Lorem Ipsum Lorem Ipsum",
    content: "Please add your content here. Keep it short and simple. And smile :)",
    date: "Sabtu, 16 Agustus 2025",
    thumbnail:
      "https://images.unsplash.com/photo-1579532536935-619928decd08?w=500&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1604595704321-f24afaa2fa6e?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1604595704321-f24afaa2fa6e?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1604595704321-f24afaa2fa6e?w=500&auto=format&fit=crop&q=60",
    ],
    descriptions: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
      "Lanjutan Lorem Ipsum dengan detail tambahan...",
      "Bagian terakhir Lorem Ipsum untuk melengkapi konten.",
    ],
    status: "Published",
    author: "Admin Bekraf",
  },
  {
    id: 2,
    title: "Berita Ekonomi Kreatif Terbaru",
    content: "Informasi terbaru seputar perkembangan subsektor ekonomi kreatif di Indonesia.",
    date: "Minggu, 17 Agustus 2025",
    thumbnail:
      "https://plus.unsplash.com/premium_photo-1692291542935-fb2b17b83879?w=500&auto=format&fit=crop&q=60",
    images: ["https://placehold.co/800x400", "https://placehold.co/800x400?text=Image+2"],
    descriptions: [
      "Detail informasi perkembangan subsektor kreatif di Indonesia bagian pertama.",
      "Penjelasan lanjutan tentang subsektor kreatif dan potensinya.",
      "Ringkasan dampak positif bagi UMKM kreatif.",
    ],
    status: "Non Published",
    author: "John Doe",
  },
  {
    id: 3,
    title: "Kegiatan Bekraf Bulan Ini",
    content: "Bekraf meluncurkan program baru untuk mendukung UMKM kreatif di berbagai daerah.",
    date: "Senin, 18 Agustus 2025",
    thumbnail: "https://placehold.co/600x400",
    images: ["https://placehold.co/800x400", "https://placehold.co/800x400?text=Image+2"],
    descriptions: [
      "Bekraf meluncurkan program baru dengan fokus pada pelatihan UMKM kreatif.",
      "Program ini mencakup pendanaan, mentoring, dan akses pasar.",
      "Harapannya, program ini bisa meningkatkan daya saing UMKM di tingkat nasional maupun global.",
    ],
    status: "Published",
    author: "Jane Smith",
  },
  // ... lanjutkan data lainnya
];

export default function NewsTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(tableData.length / itemsPerPage);

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  const currentData = tableData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm text-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-50">
            <tr>
              {["No", "Thumbnail", "Title", "Content", "Author", "Date", "Status", "Actions"].map(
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
            {currentData.map((news, index) => (
              <tr key={news.id} className="hover:bg-gray-50 transition">
                <td className="px-3 py-2 text-gray-700 align-middle">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                <td className="px-3 py-2 align-middle">
                  <img
                    src={news.thumbnail}
                    alt={news.title}
                    className="w-12 h-12 object-cover rounded-md mx-auto"
                  />
                </td>
                <td className="px-3 py-2 text-gray-700 align-middle max-w-[120px] break-words">
                  <p className="line-clamp-1"> {news.title}</p>
                </td>
                <td className="px-3 py-2 text-gray-500 align-middle max-w-[180px] break-words">
                  <p className="line-clamp-1">{news.content}</p>
                </td>

                <td className="px-3 py-2 text-gray-700 align-middle max-w-[120px] break-words">
                  {news.author || "-"}
                </td>
                <td className="px-3 py-2 text-gray-700 align-middle whitespace-nowrap">
                  {news.date}
                </td>
                <td className="px-3 py-2 align-middle">
                  <span
                    className={`px-2.5 py-1 inline-flex items-center justify-center rounded-full text-[11px] font-medium tracking-wide ${
                      news.status === "Published"
                        ? "bg-green-100 text-green-700 border border-green-300"
                        : "bg-red-100 text-red-700 border border-red-300"
                    }`}
                  >
                    <p className="line-clamp-1">{news.status}</p>
                  </span>
                </td>

                <td className="px-3 py-2 align-middle">
                  <div className="flex gap-1">
                    <button
                      className="px-2 py-1 rounded text-[10px] bg-blue-500 text-white hover:bg-blue-600"
                      onClick={() => setSelectedNews(news)}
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
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 animate-fadeIn">
            {/* Header */}
            <div className="text-center mb-8">
              <h3 className="text-3xl font-extrabold text-gray-900 mb-2">{selectedNews.title}</h3>
              <p className="text-sm text-gray-500">{selectedNews.date}</p>
            </div>

            {/* Thumbnail utama */}
            <img
              src={selectedNews.thumbnail}
              alt={selectedNews.title}
              className="w-full h-72 object-cover rounded-xl shadow-md mb-10"
            />

            {/* Images + Descriptions */}
            <div className="space-y-12">
              {selectedNews.images.map((img, i) => (
                <div key={i} className="space-y-4">
                  <img
                    src={img}
                    alt={`Image ${i + 1}`}
                    className="w-full h-64 object-cover rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.02]"
                  />
                  <p className="text-gray-700 text-base leading-relaxed border-l-4 border-blue-500 pl-4">
                    {selectedNews.descriptions[i] || ""}
                  </p>
                </div>
              ))}
            </div>

            {/* Status & Author */}
            <div className="mt-10 border-t pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold text-gray-800">Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium text-white ${
                    selectedNews.status === "Published" ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {selectedNews.status}
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-800">Author:</span>{" "}
                {selectedNews.author || "-"}
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end mt-8">
              <button
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition"
                onClick={() => setSelectedNews(null)}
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
