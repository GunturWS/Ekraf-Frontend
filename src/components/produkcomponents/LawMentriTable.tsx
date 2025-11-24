import { useMemo, useState } from "react";
import { FileDown, Search, BarChart3 } from "lucide-react";

type LawRow = { id: string; title: string; author?: string; date: string; hits?: number; fileUrl: string };
type LawMentriTableProps = { data?: LawRow[]; onDownload?: (id: string) => void };

export const LawMentriTable = ({ data = [], onDownload = (id) => console.log("download", id) }: LawMentriTableProps) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "hits">("newest");
  const perPage = 8;

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const q = search.toLowerCase();
      return row.title.toLowerCase().includes(q) || row.author?.toLowerCase().includes(q) || new Date(row.date).toLocaleDateString().includes(q);
    });
  }, [data, search]);

  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    if (sortBy === "newest") sorted.sort((a, b) => +new Date(b.date) - +new Date(a.date));
    else if (sortBy === "oldest") sorted.sort((a, b) => +new Date(a.date) - +new Date(b.date));
    else if (sortBy === "hits") sorted.sort((a, b) => (b.hits ?? 0) - (a.hits ?? 0));
    return sorted;
  }, [filteredData, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / perPage));
  const pageData = useMemo(() => sortedData.slice((page - 1) * perPage, page * perPage), [sortedData, page]);

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
        <div className="relative w-full sm:w-1/2">
          <input
            type="text"
            placeholder="Cari judul, penulis, atau tanggal..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
        <div className="relative inline-block w-56">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="w-full appearance-none border border-gray-300 rounded-xl px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm">
            <option value="newest">📅 Terbaru</option>
            <option value="oldest">⌛ Terlama</option>
            <option value="hits">🔥 Paling Banyak Dilihat</option>
          </select>
          <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">▼</span>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Judul</th>
              <th className="px-4 py-3 text-left hidden sm:table-cell">Penulis</th>
              <th className="px-4 py-3 text-left">Tanggal</th>
              <th className="px-4 py-3 text-center hidden md:table-cell">Hit</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500">Tidak ada data.</td>
              </tr>
            ) : (
              pageData.map((row) => (
                <tr key={row.id} className="odd:bg-white even:bg-gray-50">
                  <td className="px-4 py-3 align-middle max-w-[420px]"><div className="font-medium text-gray-800 line-clamp-2">{row.title}</div></td>
                  <td className="px-4 py-3 align-middle hidden sm:table-cell">{row.author}</td>
                  <td className="px-4 py-3 align-middle">{new Date(row.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-center align-middle hidden md:table-cell"><div className="inline-flex items-center gap-1 text-gray-700"><BarChart3 size={14} /> {row.hits ?? 0}</div></td>
                  <td className="px-4 py-3 text-center align-middle">
                    <a href={row.fileUrl} target="_blank" rel="noopener noreferrer" onClick={() => onDownload(row.id)} className="inline-flex items-center gap-2 px-3 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition text-sm">
                      <FileDown size={16} /> Unduh
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
        <div>Menampilkan {Math.min(sortedData.length, (page - 1) * perPage + 1)}–{Math.min(page * perPage, sortedData.length)} dari {sortedData.length}</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
          <span className="px-3 py-1 border rounded bg-white">{page}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  );
};
