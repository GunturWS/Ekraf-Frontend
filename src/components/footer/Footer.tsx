import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { MdLocationOn, MdPhone, MdEmail } from 'react-icons/md';

const Footer = () => {
  return (
    <footer className="text-white bg-blue-900">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img src="/src/assets/logoekraf.png" alt="Logo Ekraf" className="w-auto h-16 mb-4" />
              <h3 className="mb-2 text-xl font-bold">Badan Ekonomi Kreatif</h3>
              <p className="text-sm leading-relaxed text-blue-200">Badan Ekonomi Kreatif Bontang</p>
            </div>
          </div>
          <div className="lg:col-span-1">
            <h4 className="mb-4 text-lg font-semibold">Kontak Kami</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MdLocationOn className="flex-shrink-0 mt-1 mr-3 text-blue-300" />
                <div className="text-sm text-blue-200">
                  <p>Kantor Dinas Pemuda, Olahraga dan Pariwisata (Dispopar) Bontang</p>
                  <p>Jl. alan Jendral Sudirman RT06, Kelurahan, Tj. Laut, Kec. Bontang Sel., Kota Bontang </p>
                  <p>Kalimantan Timur 75325</p>
                </div>
              </div>
              <div className="flex items-center"><MdPhone className="mr-3 text-blue-300" /><span className="text-sm text-blue-200">(021) 383 8303</span></div>
              <div className="flex items-center"><MdEmail className="mr-3 text-blue-300" /><span className="text-sm text-blue-200">info@ekraf-bontang.go.id</span></div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <h4 className="mb-4 text-lg font-semibold">Menu Utama</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Beranda</a></li>
              <li><a href="/profil/lembaga" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Profil</a></li>
              <li><a href="/news" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Berita</a></li>
              <li><a href="/announcement" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Pengumuman</a></li>
              <li><a href="/publisher/newsletter" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Newsletter</a></li>
            </ul>
          </div>
          <div className="lg:col-span-1">
            <h4 className="mb-4 text-lg font-semibold">PPID</h4>
            <ul className="mb-6 space-y-2">
              <li><a href="/ppid/about" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Tentang PPID</a></li>
              <li><a href="/ppid/profil" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Profil PPID</a></li>
              <li><a href="/ppid/tugas&fungsi" className="text-sm text-blue-200 transition-colors duration-200 hover:text-white">Tugas & Fungsi</a></li>
            </ul>
            <div>
              <h5 className="mb-3 font-semibold text-md">Ikuti Kami</h5>
              <div className="flex space-x-3">
                <a href="#" className="p-2 transition-colors duration-200 bg-blue-800 rounded-full hover:bg-blue-700" aria-label="Facebook"><FaFacebookF className="w-4 h-4" /></a>
                <a href="#" className="p-2 transition-colors duration-200 bg-blue-800 rounded-full hover:bg-blue-700" aria-label="Twitter"><FaTwitter className="w-4 h-4" /></a>
                <a href="#" className="p-2 transition-colors duration-200 bg-blue-800 rounded-full hover:bg-blue-700" aria-label="Instagram"><FaInstagram className="w-4 h-4" /></a>
                <a href="#" className="p-2 transition-colors duration-200 bg-blue-800 rounded-full hover:bg-blue-700" aria-label="YouTube"><FaYoutube className="w-4 h-4" /></a>
                <a href="#" className="p-2 transition-colors duration-200 bg-blue-800 rounded-full hover:bg-blue-700" aria-label="LinkedIn"><FaLinkedinIn className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-blue-800">
        <div className="container px-4 py-6 mx-auto">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 text-sm text-blue-200 md:mb-0">
              <p>&copy; 2025 Badan Ekonomi Kreatif. Semua hak dilindungi.</p>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-blue-200 transition-colors duration-200 hover:text-white">Kebijakan Privasi</a>
              <a href="#" className="text-blue-200 transition-colors duration-200 hover:text-white">Syarat & Ketentuan</a>
              <a href="#" className="text-blue-200 transition-colors duration-200 hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
