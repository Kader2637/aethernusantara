"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { activateOnKeyboard } from "@/lib/keyboardActivation";
import { useEscapeDismiss } from "@/hooks/useEscapeDismiss";
import { 
  Smartphone, 
  Send, 
  X, 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowUpRight,
  Code2,
  CheckCircle2,
  Cpu
} from "lucide-react";

export default function JasaMobileAppPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEscapeDismiss(isModalOpen, setIsModalOpen);
  const [selectedService, setSelectedService] = useState({ title: "", price: 0 });
  const [formData, setFormData] = useState({ name: "", desc: "", offer: "" });
  const [errorPrice, setErrorPrice] = useState(false);

  const services = [
    { id: 1, title: "MVP Mobile App (iOS & Android)", type: "Startup & Bisnis", icon: "🚀", price: 750000, desc: "Aplikasi mobile versi awal cepat dengan React Native/Flutter, autentikasi user, navigasi bersih, dan integrasi API.", isFeatured: true },
    { id: 2, title: "E-Commerce & Online Store App", type: "Katalog & Transaksi", icon: "🛍️", price: 1200000, desc: "Aplikasi toko online lengkap dengan katalog produk, keranjang belanja, integrasi payment gateway, dan notifikasi order.", isFeatured: true },
    { id: 3, title: "On-Demand & Booking App", type: "Layanan & Reservasi", icon: "📍", price: 1500000, desc: "Aplikasi sistem pemesanan jasa/reservasi dengan pelacakan lokasi realtime, integrasi peta Google Maps, dan chat.", isFeatured: true },
    { id: 4, title: "Internal Enterprise & POS App", type: "Manajemen & Kasir", icon: "📊", price: 1000000, desc: "Aplikasi operasional karyawan, sistem kasir tablet, absensi geotagging, dan sinkronisasi stok gudang otomatis." },
    { id: 5, title: "Social & Community App", type: "Interaktif", icon: "💬", price: 1300000, desc: "Aplikasi komunitas interaktif dengan fitur feed posting, direct message realtime, profile badge, dan group forum." },
    { id: 6, title: "API Backend & Supabase Sync", type: "Infrastruktur", icon: "⚡", price: 500000, desc: "Pembangunan REST API berlatensi rendah, database Supabase / PostgreSQL, dan setup cloud push notification (FCM)." },
    { id: 7, title: "App Store & Play Store Publish", type: "Deployment", icon: "🌐", price: 300000, desc: "Pendampingan build release APK/AAB & IPA, signing certificate, penyiapan aset screenshot, dan panduan lolos review." },
    { id: 8, title: "Figma UI to Mobile Code", type: "Frontend Slicing", icon: "🎨", price: 350000, desc: "Konversi desain Figma pixel-perfect menjadi komponen native React Native / Flutter dengan gesture halus 60fps." },
    { id: 9, title: "Performa & Bug Optimization", type: "Maintenance", icon: "🛠️", price: 250000, desc: "Audit performa aplikasi, pembersihan memory leak, optimasi ukuran bundle, dan perbaikan crash sistem." },
    { id: 10, title: "Custom Mobile Solution", type: "Konsep Khusus", icon: "⚙️", price: "Flexible", desc: "Punya ide aplikasi unik dengan hardware Bluetooth, IoT, atau AI interaktif? Konsultasikan blueprint-nya dengan kami." }
  ];

  const formatPrice = (price) => {
    if (price === "Flexible") return "Harga Menyesuaikan";
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
  };

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setFormData({ ...formData, offer: service.price !== "Flexible" ? service.price : "" });
    setErrorPrice(false);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const offerValue = parseInt(formData.offer);

    if (offerValue < 150000 && selectedService.price !== "Flexible") {
      setErrorPrice(true);
      return;
    }

    const formattedOffer = selectedService.price === "Flexible" ? "Fleksibel / Sesuai Diskusi" : formatPrice(offerValue);
    const waText = `Halo tim AETHER NUSANTARA! 👋\n\nSaya tertarik memesan jasa *Mobile App Development*: *${selectedService.title}*.\n\n👤 *Nama/Instansi:* ${formData.name}\n📱 *Platform:* iOS / Android\n📝 *Rincian Kebutuhan Aplikasi:*\n${formData.desc}\n\n💰 *Estimasi Budget:* ${formattedOffer}\n\nMohon info ketersediaan untuk diskusi teknis lebih lanjut. Terima kasih!`;
    window.open(`https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`, "_blank");
    setIsModalOpen(false);
  };

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-24 pb-24 transition-colors duration-300">
      {/* Ambient background glows */}
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/jasa" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Layanan</Link>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">Mobile App</span>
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
          <Smartphone className="w-4 h-4" />
          Katalog Mobile App Development (iOS & Android)
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          APLIKASI MOBILE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 dark:from-blue-400 dark:via-indigo-300 dark:to-cyan-300">
            NATIVE & SMOOTH.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Kami membangun aplikasi mobile berkecepatan tinggi untuk ekosistem iOS dan Android menggunakan React Native & Flutter, terhubung dengan cloud backend dan database realtime.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span>React Native & Flutter Native</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#001f54] dark:text-blue-400" />
            <span>Arsitektur Skalabel & Aman</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Layers className="w-3.5 h-3.5 text-cyan-500" />
            <span>Lolos Uji Play Store & App Store</span>
          </div>
        </motion.div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const isFeatured = svc.isFeatured;
            const isCustom = svc.id === 10;

            if (isCustom) {
              return (
                <div
                  key={svc.id}
                  onClick={() => handleOpenModal(svc)}
                  onKeyDown={(event) => activateOnKeyboard(event, () => handleOpenModal(svc))}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pilih layanan ${svc.title}`}
                  className="interactive-card md:col-span-2 lg:col-span-3 rounded-3xl bg-white dark:bg-slate-900/60 border border-blue-500/30 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-blue-500 cursor-pointer transition-all duration-300 shadow-xl"
                >
                  <div className="flex items-start md:items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-3xl shrink-0">
                      {svc.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-500/20">
                        Kustom & Enterprise
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">
                        {svc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mt-1 leading-relaxed">
                        {svc.desc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 w-full md:w-auto border-t md:border-t-0 border-slate-200 dark:border-slate-800 pt-4 md:pt-0">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">Fleksibel</span>
                    <span className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-500/20">
                      Diskusikan Aplikasi
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={svc.id}
                onClick={() => handleOpenModal(svc)}
                onKeyDown={(event) => activateOnKeyboard(event, () => handleOpenModal(svc))}
                role="button"
                tabIndex={0}
                aria-label={`Pilih layanan ${svc.title}`}
                className={`interactive-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border cursor-pointer transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                  isFeatured
                    ? "bg-white dark:bg-slate-900/80 border-blue-500/40 hover:border-blue-500 shadow-blue-500/5"
                    : "bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                      {svc.icon}
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      isFeatured ? "bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}>
                      {svc.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Estimasi Mulai
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      {formatPrice(svc.price)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Order
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. ORDER / INQUIRY MODAL */}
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
              aria-label="Formulir pemesanan mobile app"
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                <div>
                  <h3 className="text-xl font-black">Formulir Pesanan Mobile App</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Layanan: <span className="text-blue-600 dark:text-blue-400 font-bold">{selectedService.title}</span></p>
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
                    Nama Klien / Instansi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Rian / Startup Nusantara"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Rincian Kebutuhan Aplikasi <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Ceritakan fitur utama aplikasi (misal: login, katalog, chat, pembayaran) dan target platform (Android / iOS)..."
                    value={formData.desc}
                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Tawaran / Estimasi Anggaran (Rp) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="150000"
                    placeholder="Minimal Rp 150.000"
                    value={formData.offer}
                    onChange={(e) => setFormData({ ...formData, offer: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  {errorPrice && (
                    <p className="text-xs text-red-500 mt-1">Penawaran minimal adalah Rp 150.000</p>
                  )}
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
