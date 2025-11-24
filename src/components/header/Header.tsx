import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo1 from "../../assets/logoekraf.png";
import { Link, useNavigate } from "react-router-dom";

type MenuItem = { title: string; desc: string; href: string };
type Menu = { name: string; href?: string; dropdown?: MenuItem[] };

export const Header = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const menus: Menu[] = [
    { name: "Beranda", href: "/" },
    {
      name: "Berita",
      dropdown: [
        { title: "Berita", desc: "Seputar Informasi Berita", href: "/news" },
        { title: "Pengumuman", desc: "Informasi Pengumuman", href: "/announcement" },
        { title: "Ragam Ekraf", desc: "Informasi Ragam Ekraf", href: "/ragam-ekraf" },
        { title: "Promosi", desc: "Promosi Ekraf", href: "/promosi" },
      ],
    },
    {
      name: "Profil",
      dropdown: [
        { title: "Profil Lembaga", desc: "Profil Lembaga", href: "/profil/lembaga" },
        {
          title: "Struktur organisasi",
          desc: "Profil Pejabat",
          href: "/profil/struktur-organisasi",
        },
        { title: "Profil Pimpinan", desc: "Profil Menteri", href: "/profil/profil-pimpinan" },
        {
          title: "Agenda Kegiatan Pimpinan",
          desc: "Profil Wakil Menteri",
          href: "/profil/agenda-kegiatan-pimpinan",
        },
        {
          title: "Data Kepegawaian",
          desc: "Profil Wakil Menteri",
          href: "/profil/data-kepegawaian",
        },
        {
          title: "Relasi Anggaran",
          desc: "Profil Wakil Menteri",
          href: "/profil/realisasi-anggaran",
        },
        { title: "e-Announcement LHKPN", desc: "Profil Wakil Menteri", href: "/profil/wamen" },
      ],
    },
    {
      name: "Publikasi",
      dropdown: [
        { title: "Newsletter", desc: "Kumpulan Newsletter", href: "/publisher/newsletter" },
        { title: "Publikasi Digital", desc: "Publikasi Digital", href: "/publisher/digital" },
        { title: "Pustaka", desc: "Pustaka Ekraf", href: "/publisher/pustaka" },
        { title: "Tenaga Kerja", desc: "Kumpulan Tenaga Kerja", href: "/publisher/tenaga-kerja" },
      ],
    },
    {
      name: "Statistik",
      dropdown: [
        {
          title: "Potensi Ekonomi Kreatif Indonesia",
          desc: "Statistik Potensi Ekonomi Kreatif Indonesia",
          href: "/stat/potensi-ekonomi-kreatif-indonesia",
        },
      ],
    },
    {
      name: "Reformasi Birokrasi",
      dropdown: [
        {
          title: "Profil Reformasi Birokrasi",
          desc: "Profil Reformasi Birokrasi",
          href: "/profil-reformasi-birokrasi",
        },
      ],
    },
    {
      name: "Produk Hukum",
      dropdown: [
        {
          title: "Undang-Undang",
          desc: "Sepurat Peraturan Undang-Undang ",
          href: "/produk-hukum/undang-undang",
        },
        {
          title: "Peraturan Pemerintah",
          desc: "Seputar Peraturan Pemerintah",
          href: "/produk-hukum/peraturan-pemerintah",
        },
        {
          title: "Peraturan Presiden",
          desc: "Seputar Peraturan Presiden",
          href: "/produk-hukum/peraturan-presiden",
        },
        {
          title: "Peraturan Mentri",
          desc: "Seputar Peraturan Mentri",
          href: "/produk-hukum/peraturan-mentri",
        },
        {
          title: "Naskah Kerja Sama",
          desc: "Seputar Naskah Kerja Sama",
          href: "/produk-hukum/naskah-kerja-sama",
        },
        {
          title: "Rancangan Produk Hukum",
          desc: "Seputar Informasi Produk Hukum",
          href: "/produk-hukum/rancangan-produk-hukum",
        },
        {
          title: "Produk Hukum Lainnya",
          desc: "Seputrar Informasi Produk Hukum Lainnya",
          href: "/produk-hukum/produk-hukum-lainnya",
        },
      ],
    },
    {
      name: "PPID",
      dropdown: [
        {
          title: "Tentang PPID",
          desc: "Seputar Informasi PPID Kemenekraf / Bekraf Republik Indonesia",
          href: "/ppid/tentang-ppid",
        },
        { title: "Profil PPID", desc: "Seputar Informasi PPID", href: "/ppid/profil-ppid" },
        {
          title: "Tugas Dan Fungsi PPID",
          desc: "Seputar Informasi PPID",
          href: "/ppid/tugas-fungsi-ppid",
        },
        {
          title: "Struktur Organisasi PPID",
          desc: "Struktur Organisasi PPID Kemenekraf / Bekraf Republik Indonesia",
          href: "/ppid/struktur-organisasi-ppid",
        },
        {
          title: "Visi dan Misi PPID",
          desc: "Seputar Informasi PPID",
          href: "/ppid/visi-dan-misi-ppid",
        },
        { title: "Regulasi PPID", desc: "Seputar Informasi PPID", href: "/ppid/regulasi-ppid" },
        { title: "Jam Pleayanan PPID", desc: "", href: "/ppid/jam-pelayanan-ppid" },
        { title: "Formulir PPID", desc: "", href: "/ppid/formulir-ppid" },
      ],
    },
    { name: "Hubungi", href: "/hubungi" },
  ];

  const handleToggleMenu = (menuName: string) =>
    setActiveMenu(activeMenu === menuName ? null : menuName);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tombol dashboard klik
  const handleDashboardClick = () => {
    if (isLoggedIn) {
      navigate("/admin/dashboard");
    } else {
      navigate("/admin/signin");
    }
  };

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "lg:backdrop-blur-md lg:bg-white/70" : "lg:bg-white"
      } bg-white`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col relative">
        <div className="flex items-center justify-between lg:justify-center mb-4">
          <img src={Logo1} alt="Logo 1" className="h-12 lg:h-10 w-auto" />
          <button className="lg:hidden text-gray-700" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
        <div className="border-t border-gray-300 mb-4 hidden lg:block" />
        <div className="hidden lg:flex justify-between items-center relative">
          <nav className="flex items-center gap-8 text-gray-700 text-sm font-medium">
            {menus.map((menu, idx) => (
              <div key={idx} className="relative group">
                {menu.dropdown ? (
                  <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors ">
                    <span>{menu.name}</span>
                    <ChevronDown size={16} />
                  </div>
                ) : (
                  <Link to={menu.href!} className="hover:text-blue-600 transition-colors ">
                    {menu.name}
                  </Link>
                )}
                {menu.dropdown && (
                  <div className="absolute left-0 top-full mt-2 min-w-[220px] bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="flex flex-col gap-3 p-4">
                      {menu.dropdown.map((item, i) => (
                        <Link
                          key={i}
                          to={item.href}
                          className="flex flex-col hover:bg-gray-100 p-2 rounded transition"
                        >
                          <span className="text-black text-sm font-semibold truncate">
                            {item.title}
                          </span>
                          <span className="text-gray-600 text-xs line-clamp-1">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <button
            onClick={handleDashboardClick}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-sky-500 text-white rounded-lg font-semibold shadow hover:opacity-90 transition"
          >
            Dashboard
          </button>
        </div>
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 z-50 lg:hidden ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <img src={Logo1} alt="Logo" className="h-10 w-auto" />
            <button onClick={() => setMobileOpen(false)}>
              <X size={28} />
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-2 overflow-y-auto h-[calc(100%-64px)]">
            {menus.map((menu, idx) => (
              <div key={idx} className="flex flex-col">
                {menu.dropdown ? (
                  <>
                    <button
                      className="flex items-center justify-between py-2 text-gray-700 font-medium"
                      onClick={() => handleToggleMenu(menu.name)}
                    >
                      {menu.name}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          activeMenu === menu.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 pl-4 ${
                        activeMenu === menu.name ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {menu.dropdown.map((item, i) => (
                        <Link
                          key={i}
                          to={item.href}
                          className="block text-gray-600 text-sm py-2 hover:text-blue-600"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={menu.href!}
                    className="py-2 text-gray-700 font-medium hover:text-blue-600"
                  >
                    {menu.name}
                  </Link>
                )}
              </div>
            ))}
            <button
              onClick={handleDashboardClick}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-sky-500 text-white rounded-lg font-semibold shadow hover:opacity-90 transition"
            >
              Dashboard
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
