import { Routes, Route } from "react-router-dom";
import { Header } from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Beranda from "./pages/beranda";
import Berita from "./pages/berita/Berita/Berita";
import BeritaDetail from "./pages/berita/Berita/BeritaDetail";
import Pengumuman from "./pages/berita/Pengumuman/Pengumuman";
import PengumumanDetail from "./pages/berita/Pengumuman/PengumumanDetail";
import Profil from "./pages/profile/ProfilLembga/Profil";
import Newsletter from "./pages/publikasi/Newsletter/Newsletter";
import NewsletterDetail from "./pages/publikasi/Newsletter/NewsletterDetail";
import AboutPPID from "./pages/PPID/TentangPPID/AboutPPID";
import ProfilPPID from "./pages/PPID/ProfilPPID/ProfilPPID";
import { TugasFungsiPPID } from "./pages/PPID/Tugas&FungsiPPID/TugasFungsiPPID";
import Promosi from "./pages/berita/promosi/Promosi";
import PromosiDetail from "./pages/berita/promosi/PromosiDetail";
import RagamEkraf from "./pages/berita/ragamEkraf/RagamEkraf";
import RagamEkrafDetail from "./pages/berita/ragamEkraf/RagamEkrafDetail";
import Pustaka from "./pages/publikasi/Pustaka/Pustaka";
import PustakaDetail from "./pages/publikasi/Pustaka/PustakaDetail";
import PotensiEkonomiDetail from "./pages/statistik/PotensiEkonomi.jsx/PotensiEkonomiDetail";
import PotensiEkonomi from "./pages/statistik/PotensiEkonomi.jsx/PotensiEkonomi";
import ProfilReformasiBirokrasi from "./pages/reformasiBirokrasi/Profil/ProfilReformasiBirokrasi";
import UndangUndang from "./pages/produkHukum/UndangUndang/UndangUndang";
import PeraturanPem from "./pages/produkHukum/PeraturanPemerintah/PeraturanPem";
import PeraturanPres from "./pages/produkHukum/PeraturanPresiden/PeraturanPres";
import PeraturanMentri from "./pages/produkHukum/Peraturan Mentri/PeraturanMentri";
import NaskahKerjaSama from "./pages/produkHukum/NaskahKerjaSama/NaskahKerjaSama";
import RancanganProdukHukum from "./pages/produkHukum/RancanganProdukHukum/RancanganProdukHukum";
import ProdukHukumLainnya from "./pages/produkHukum/ProdukHukumLainnya/ProdukHukumLainnya";
import StrukturOrganisasiPPID from "./pages/PPID/StrukturOrganisasiPPID/StrukturOrganisasiPPID";
import VisiMisiPPID from "./pages/PPID/VisiMisiPPID/VisiMisiPPID";
import RegulasiPPID from "./pages/PPID/RegulasiPPID/RegulasiPPID";
import FormulirPPID from "./pages/PPID/FormulirPPID/FormulirPPID";
import JamPelayananPPID from "./pages/PPID/JamPelayananPPID/JamPelayananPPID";
import TenagaKerja from "./pages/publikasi/TenagaKerja/TenagaKerja";
import TenagaKerjaDetail from "./pages/publikasi/TenagaKerja/TenagaKerjaDetail";
import { ScrollTop } from "./components/scrolltop/ScrollTop";
import HomeDashboard from "./pages/Admin/AdminDashboard/HomeDashboard";
import { LayoutUser } from "./pages/Layout/LayoutUser";
import { LayoutAdmin } from "./pages/Layout/LayoutAdmin";
import TableBerita from "./pages/Admin/AdminTabels/TableBerita";
import TablePengumuman from "./pages/Admin/AdminTabels/TablePengumuman";
import FormElements from "./pages/Admin/AdminForms/FormElements";
import Calendar from "./pages/Admin/AdminCalender/Calendar";
import NotFound from "./pages/Admin/OtherPage/NotFound";
import Blank from "./pages/Admin/OtherPage/Blank";
import SignIn from "./pages/Admin/AuthPages/SignIn";
import SignUp from "./pages/Admin/AuthPages/SignUp";

function App() {
  return (
    <>
      <ScrollTop />
      {/* <Header /> */}
      <Routes>
        <Route element={<LayoutUser />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/news" element={<Berita />} />
          <Route path="/news/:id" element={<BeritaDetail />} />
          <Route path="/announcement" element={<Pengumuman />} />
          <Route path="/announcement/:id" element={<PengumumanDetail />} />
          <Route path="/ragam-ekraf" element={<RagamEkraf />} />
          <Route path="/ragam-ekraf/:id" element={<RagamEkrafDetail />} />
          <Route path="/promosi" element={<Promosi />} />
          <Route path="/promosi/:id" element={<PromosiDetail />} />
          <Route path="/profil/lembaga" element={<Profil />} />
          <Route path="/publisher/newsletter" element={<Newsletter />} />
          <Route path="/publisher/newsletter/:id" element={<NewsletterDetail />} />
          <Route path="/publisher/pustaka" element={<Pustaka />} />
          <Route path="/publisher/pustaka/:id" element={<PustakaDetail />} />
          <Route path="/publisher/tenaga-kerja" element={<TenagaKerja />} />
          <Route path="/publisher/Tenaga-kerja/:id" element={<TenagaKerjaDetail />} />
          <Route path="/stat/potensi-ekonomi-kreatif-indonesia" element={<PotensiEkonomi />} />
          <Route
            path="/stat/potensi-ekonomi-kreatif-indonesia/detail"
            element={<PotensiEkonomiDetail />}
          />
          <Route path="/profil-reformasi-birokrasi" element={<ProfilReformasiBirokrasi />} />
          <Route path="/produk-hukum/undang-undang" element={<UndangUndang />} />
          <Route path="/produk-hukum/peraturan-pemerintah" element={<PeraturanPem />} />
          <Route path="/produk-hukum/peraturan-presiden" element={<PeraturanPres />} />
          <Route path="/produk-hukum/peraturan-pemerintah" element={<PeraturanPem />} />
          <Route path="/produk-hukum/peraturan-mentri" element={<PeraturanMentri />} />
          <Route path="/produk-hukum/naskah-kerja-sama" element={<NaskahKerjaSama />} />
          <Route path="/produk-hukum/rancangan-produk-hukum" element={<RancanganProdukHukum />} />
          <Route path="/produk-hukum/produk-hukum-lainnya" element={<ProdukHukumLainnya />} />
          <Route path="/ppid/tentang-ppid" element={<AboutPPID />} />
          <Route path="/ppid/profil-ppid" element={<ProfilPPID />} />
          <Route path="/ppid/tugas-fungsi-ppid" element={<TugasFungsiPPID />} />
          <Route path="/ppid/struktur-organisasi-ppid" element={<StrukturOrganisasiPPID />} />
          <Route path="/ppid/visi-dan-misi-ppid" element={<VisiMisiPPID />} />
          <Route path="/ppid/regulasi-ppid" element={<RegulasiPPID />} />
          <Route path="/ppid/jam-pelayanan-ppid" element={<JamPelayananPPID />} />
          <Route path="/ppid/formulir-ppid" element={<FormulirPPID />} />
        </Route>

        {/* Dashboard */}
        <Route element={<LayoutAdmin />}>
          {/*  */}
          <Route path="/admin/dashboard" element={<HomeDashboard />} />

          {/* Tables */}
          <Route path="/admin/tabel-berita" element={<TableBerita />} />
          <Route path="/admin/tabel-pengumuman" element={<TablePengumuman />} />
          <Route path="/admin/form-elements" element={<FormElements />} />
          <Route path="/admin/calender" element={<Calendar />} />
          <Route path="/blank" element={<Blank />} />

          {/* <Route path="/tabel-pengumuman" element={<TablePengumuman />} /> */}
        </Route>
        {/* Auth Admin */}
        <Route path="/admin/signin" element={<SignIn />} />
        <Route path="/admin/signup" element={<SignUp />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* <Footer /> */}
    </>
  );
}

export default App;
