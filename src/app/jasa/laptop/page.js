"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { activateOnKeyboard } from "@/lib/keyboardActivation";
import { useEscapeDismiss } from "@/hooks/useEscapeDismiss";
import { 
  Laptop, 
  Send, 
  X, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowUpRight, 
  Cpu, 
  Search, 
  Wrench, 
  BadgePercent,
  Sparkles,
  HelpCircle,
  ThumbsUp
} from "lucide-react";

export default function JasaLaptopPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEscapeDismiss(isModalOpen, setIsModalOpen);
  const [selectedPackage, setSelectedPackage] = useState({ title: "", price: 0 });
  const [formData, setFormData] = useState({
    name: "",
    budget: "",
    usageType: "Koding & Programming",
    brandPreference: "Fleksibel / Sesuai Rekomendasi",
    notes: ""
  });

  const packages = [
    {
      id: 1,
      title: "Konsultasi Spek & Rekomendasi",
      type: "Konsultasi Awal",
      price: 0,
      priceLabel: "GRATIS",
      desc: "Diskusi kebutuhan Anda untuk menentukan seri prosesor, RAM, tipe kartu grafis, dan panel layar yang paling pas dengan budget.",
      badge: "Free Consultation",
      features: [
        "Analisis kebutuhan (Koding, Desain, Kuliah, Gaming)",
        "Daftar rekomendasi 3-5 seri laptop terbaik di rentang budget",
        "Edukasi harga pasaran wajar unit second vs baru",
        "Tips menghindari penyakit umum tipe laptop tertentu"
      ]
    },
    {
      id: 2,
      title: "Jasa Inspeksi QC 50+ Titik (Unit Klien)",
      type: "Inspeksi Only",
      price: 75000,
      desc: "Anda sudah punya incaran seller (COD atau Marketplace)? Bawa unitnya ke kami atau kami dampingi untuk cek tuntas fisik & software.",
      badge: "Paling Populer",
      features: [
        "Pemeriksaan panel layar (Dead pixel, Backlight bleed, Whitespot)",
        "Uji kesehatan baterai (Cycle count, Wear level, Charging rate)",
        "Stress test CPU & GPU (Thermal throttling & Cinebench)",
        "Pengecekan SSD NVMe health, bad sector, & read/write speed",
        "Verifikasi keaslian charger adapter & segel baut mesin"
      ]
    },
    {
      id: 3,
      title: "Jastip Hunting Laptop Second Full QC",
      type: "Hunting + QC Lengkap",
      price: 150000,
      desc: "Kami yang mencarikan, menginspeksi, menegosiasikan harga terbaik, hingga unit sampai ke tangan Anda siap pakai.",
      badge: "Bebas Ribet",
      isFeatured: true,
      features: [
        "Hunting unit di area Malang / Marketplace tepercaya",
        "Negosiasi harga serendah mungkin dengan seller",
        "Pengecekan fisik dan stress test 50+ titik QC",
        "Garansi personal pendampingan cek 3x24 jam",
        "Laporan detail hasil pengujian sebelum transaksi"
      ]
    },
    {
      id: 4,
      title: "Jastip Pembelian Laptop Baru",
      type: "Unit Baru",
      price: 100000,
      desc: "Jasa pembelian laptop baru garansi resmi distributor dengan promo diskon toko termurah dan unboxing check.",
      badge: "Resmi Distributor",
      features: [
        "Pengecekan promo toko offline/online terbaik",
        "Unboxing check awal memastikan bebas cacat pabrik",
        "Verifikasi garansi resmi (Asus, Lenovo, Apple, Dell, Acer)",
        "Bonus instalasi aplikasi dasar siap pakai"
      ]
    },
    {
      id: 5,
      title: "Upgrade & Optimasi Performa",
      type: "Hardware & Tune Up",
      price: 100000,
      desc: "Jasa pasang upgrade RAM, ganti SSD NVMe kencang, repaste thermal paste premium Grizzly, & clean dust.",
      badge: "Booster Kecepatan",
      features: [
        "Pemasangan RAM Dual-Channel & SSD NVMe Gen 3/4",
        "Repaste Thermal Paste Thermal Grizzly / Arctic MX",
        "Pembersihan debu heatsink dan kipas pendingin",
        "Migrasi Windows OS / Clone SSD tanpa kehilangan data"
      ]
    },
    {
      id: 6,
      title: "Full Package All-in-One VIP",
      type: "Komplit VIP",
      price: 250000,
      desc: "Paket lengkap: Hunting unit + QC 50+ titik + Upgrade SSD/RAM + Install Software Koding/Desain + Kirim Asuransi.",
      badge: "Layanan VIP",
      isFeatured: true,
      features: [
        "Seluruh keuntungan Hunting & Inspeksi QC Ketat",
        "Gratis jasa pasang upgrade hardware",
        "Instalasi lengkap (VS Code, Node.js, Git, Adobe Suite, Office)",
        "Packing kayu tebal & asuransi pengiriman ke seluruh RI",
        "Garansi pendampingan operasional 7 hari"
      ]
    }
  ];

  const qcChecklist = [
    { name: "Layar & Display", detail: "Dead pixel, screen bleeding, ghosting, akurasi sRGB" },
    { name: "Baterai & Charger", detail: "Battery health %, cycle count, drop voltage, originalitas adapter" },
    { name: "Suhu & Thermal", detail: "Stress test CPU & GPU (Cinebench/Furmark), throttling check" },
    { name: "Drive & Kecepatan", detail: "Health & performance SSD NVMe, bad sector, read/write speed" },
    { name: "Keyboard & Trackpad", detail: "Semua tombol keyboard tester, backlight, multi-gesture touchpad" },
    { name: "Port & Konektivitas", detail: "USB Type-A, Type-C Thunderbolt, HDMI, WiFi 6, Bluetooth" },
    { name: "Audio & Webcam", detail: "Microphone input, speaker clarity (no sember), kamera web" },
    { name: "Fisik & Engsel", detail: "Kerapatan engsel hinge, lecet/dent body, baut segel pabrik" }
  ];

  const brandPillars = [
    { name: "Apple MacBook", sub: "Air & Pro (M1, M2, M3)", tag: "Desain & Mobile Dev" },
    { name: "Lenovo ThinkPad", sub: "T-Series, X1 Carbon, Yoga", tag: "Heavy Coding & Linux" },
    { name: "ASUS ROG & TUF", sub: "Zephyrus, Strix, TUF Gaming", tag: "Rendering & Gaming" },
    { name: "Dell Latitude & XPS", sub: "Precision, XPS 13/15", tag: "Korporat & Bisnis" }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
  };

  const handleOpenModal = (pkg) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedPrice = selectedPackage.priceLabel || (selectedPackage.price === 0 ? "GRATIS" : formatPrice(selectedPackage.price));
    const waText = `Halo tim AETHER NUSANTARA! 👋\n\nSaya ingin memesan layanan *Jastip Pembelian Laptop*: *${selectedPackage.title}* (${formattedPrice}).\n\n👤 *Nama Klien:* ${formData.name}\n💰 *Anggaran (Budget Laptop):* ${formData.budget || "Belum ditentukan"}\n💻 *Tujuan Pemakaian:* ${formData.usageType}\n🏷️ *Preferensi Merk/Seri:* ${formData.brandPreference}\n📝 *Catatan Khusus:*\n${formData.notes || "-"}\n\nMohon info dan rekomendasi unit terbaiknya. Terima kasih!`;
    window.open(`https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`, "_blank");
    setIsModalOpen(false);
  };

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-24 pb-24 transition-colors duration-300">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[650px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/jasa" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Layanan</Link>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">Jastip Laptop & QC</span>
        </div>
      </div>

      {/* 1. HERO SECTION - Instant Animated Entrance */}
      <section className="relative z-10 pt-10 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Laptop className="w-4 h-4" />
          Layanan Jastip & Inspeksi Laptop Terpercaya
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white uppercase italic leading-[1.05] mb-6"
        >
          BELI LAPTOP BEKAS & BARU, <br />
          <span className="text-blue-600 dark:text-blue-400">
            100% AMAN TANPA ZONK.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Butuh laptop koding, UI/UX, video editing, atau gaming tapi takut tertipu barang rusak? Tim arsitek teknologi AETHER NUSANTARA siap mencarikan, mengecek 50+ titik QC, menegosiasikan harga, hingga siap pakai.
        </motion.p>

        {/* Feature Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#001f54] dark:text-blue-400" />
            <span>Inspeksi 50+ Titik Pengujian</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Search className="w-4 h-4 text-blue-500" />
            <span>Hunting Unit Area Malang & Online</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Wrench className="w-4 h-4 text-cyan-500" />
            <span>Bisa Upgrade RAM & SSD Sekaligus</span>
          </div>
        </motion.div>
      </section>

      {/* 2. PACKAGES GRID */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-500/20">
            Pilihan Paket Layanan
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 uppercase italic">
            Transparan, Jelas, & Bergaransi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const isFeatured = pkg.isFeatured;
            return (
              <div
                key={pkg.id}
                onClick={() => handleOpenModal(pkg)}
                onKeyDown={(event) => activateOnKeyboard(event, () => handleOpenModal(pkg))}
                role="button"
                tabIndex={0}
                aria-label={`Pilih paket ${pkg.title}`}
                className={`interactive-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border cursor-pointer transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                  isFeatured
                    ? "bg-white dark:bg-slate-900/80 border-blue-500/40 hover:border-blue-500"
                    : "bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
                      {pkg.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {pkg.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {pkg.desc}
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Biaya Jasa
                    </span>
                    <span className="text-xl font-black text-slate-900 dark:text-white">
                      {pkg.priceLabel || formatPrice(pkg.price)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Pilih Paket
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 50+ TITIK QC INSPECTION CHECKLIST */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-16 border-t border-slate-200 dark:border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-500/20">
            Prosedur Quality Control
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 uppercase italic">
            Checklist 50+ Titik Pengujian
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Setiap unit yang kami periksa melewati serangkaian stress test dan inspeksi mikroskopis sebelum transaksi disepakati.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {qcChecklist.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-[#001f54] dark:text-blue-400 shrink-0" />
                <h4 className="text-sm font-black text-slate-900 dark:text-white">{item.name}</h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ORDER / INQUIRY MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              role="dialog"
              aria-modal="true"
              aria-label="Formulir jastip dan inspeksi laptop"
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                <div>
                  <h3 className="text-xl font-black">Formulir Pesanan Jastip Laptop</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Paket: <span className="text-[#001f54] dark:text-blue-400 font-bold">{selectedPackage.title}</span></p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Nama Klien <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Fikri Maulana"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Rentang Budget Laptop (Rp) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 5 - 8 Juta / Maksimal 15 Juta"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Tujuan Pemakaian Utama
                  </label>
                  <select
                    value={formData.usageType}
                    onChange={(e) => setFormData({ ...formData, usageType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Koding & Web/Mobile Programming">Koding & Web/Mobile Programming</option>
                    <option value="UI/UX & Desain Grafis (Figma/Adobe)">UI/UX & Desain Grafis (Figma/Adobe)</option>
                    <option value="Video Editing Sinematik & 3D">Video Editing Sinematik & 3D</option>
                    <option value="Kuliah & Kebutuhan Kantor/Harian">Kuliah & Kebutuhan Kantor/Harian</option>
                    <option value="Gaming & Streamer Heavy-Duty">Gaming & Streamer Heavy-Duty</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Preferensi Merek / Tipe (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: MacBook Air M1, ThinkPad T480/T14, ROG Zephyrus, bebas"
                    value={formData.brandPreference}
                    onChange={(e) => setFormData({ ...formData, brandPreference: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Catatan Tambahan
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Contoh: Butuh layar IPS bagus, harus ringan dibawa ke kampus/kantor..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Hubungi</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
