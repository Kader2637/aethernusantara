"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { activateOnKeyboard } from "@/lib/keyboardActivation";
import { useEscapeDismiss } from "@/hooks/useEscapeDismiss";
import { 
  Globe, 
  Send, 
  X, 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowUpRight 
} from "lucide-react";

export default function JasaWebPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEscapeDismiss(isModalOpen, setIsModalOpen);
  const [selectedService, setSelectedService] = useState({ title: "", price: 0 });
  const [formData, setFormData] = useState({ name: "", desc: "", offer: "" });
  const [errorPrice, setErrorPrice] = useState(false);

  const services = [
    { id: 1, title: "Undangan Digital", type: "Event", icon: "💌", price: 75000, desc: "Web undangan pernikahan/acara modern dengan fitur RSVP, galeri foto, musik otomatis, dan countdown interaktif." },
    { id: 2, title: "Landing Page", type: "Sales", icon: "🚀", price: 150000, desc: "Halaman tunggal optimasi konversi tinggi untuk kampanye promosi, iklan produk berbayar, atau peluncuran startup.", isFeatured: true },
    { id: 3, title: "Web Portfolio", type: "Personal", icon: "👨‍💻", price: 100000, desc: "Tingkatkan personal branding profesional Anda dengan showcase CV digital interaktif, animasi smooth, dan form kontak." },
    { id: 4, title: "Company Profile", type: "Corporate", icon: "🏢", price: 350000, desc: "Kredibilitas perusahaan dengan website multipage profesional, profil tim, layanan, galeri, dan form kontak dinamis.", isFeatured: true },
    { id: 5, title: "Web Katalog", type: "F&B / Retail", icon: "🍔", price: 250000, desc: "Katalog produk atau menu digital estetik dengan keranjang ringkas yang terhubung langsung ke order WhatsApp." },
    { id: 6, title: "Blog & Portal Artikel", type: "Media", icon: "📝", price: 400000, desc: "Platform artikel/berita dilengkapi panel admin (CMS) ringan untuk kemudahan publikasi konten mandiri." },
    { id: 7, title: "E-Commerce Toko Online", type: "Store", icon: "🛒", price: 800000, desc: "Website toko online terintegrasi dengan keranjang belanja, kalkulasi ongkos kirim otomatis, dan invoice checkout." },
    { id: 8, title: "Sistem Reservasi & Booking", type: "System", icon: "📅", price: 1000000, desc: "Sistem booking jadwal temu dokter, reservasi meja kafe/restoran, tiket, atau hotel dengan kalender interaktif." },
    { id: 9, title: "Web App & Dashboard", type: "Complex", icon: "📈", price: 1500000, desc: "Sistem Informasi Manajemen kustom, Aplikasi Kasir (POS), CRM, dan database relasional berbasis Next.js & Supabase.", isFeatured: true },
    { id: 10, title: "Custom Web Architecture", type: "Idea", icon: "⚙️", price: "Flexible", desc: "Punya ide sistem atau aplikasi web khusus? Diskusikan arsitektur dan estimasi anggarannya bersama kami." }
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

    if (offerValue < 75000 && selectedService.price !== "Flexible") {
      setErrorPrice(true);
      return;
    }

    const formattedOffer = selectedService.price === "Flexible" ? "Fleksibel / Sesuai Diskusi" : formatPrice(offerValue);
    const waText = `Halo tim AETHER NUSANTARA! 👋\n\nSaya ingin memesan/mengajukan penawaran untuk layanan *Web Development*: *${selectedService.title}*.\n\n👤 *Nama/Instansi:* ${formData.name}\n📝 *Deskripsi Kebutuhan:*\n${formData.desc}\n\n💰 *Estimasi Anggaran:* ${formattedOffer}\n\nMohon info ketersediaan dan diskusi selanjutnya. Terima kasih!`;
    window.open(`https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`, "_blank");
    setIsModalOpen(false);
  };

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-24 pb-24 transition-colors duration-300">
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/jasa" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Layanan</Link>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">Web Development</span>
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
          <Globe className="w-4 h-4" />
          Katalog Web Development
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          ARSITEKTUR <br />
          <span className="text-blue-600 dark:text-blue-400">
            WEB MODERN.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Dari landing page berkonversi tinggi hingga sistem manajemen kompleks. Kami membangun arsitektur web berperforma tinggi dengan Next.js, React, dan Tailwind CSS.
        </motion.p>

        {/* Feature Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span>Skor PageSpeed 95+</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#001f54] dark:text-blue-400" />
            <span>Clean Code & SEO Friendly</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Layers className="w-3.5 h-3.5 text-cyan-500" />
            <span>Responsif Mobile & Desktop</span>
          </div>
        </motion.div>
      </section>

      {/* 2. SERVICES GRID */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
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
                        Kustom & Skalabilitas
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
                      Diskusikan Kebutuhan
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
              aria-label="Formulir pemesanan web development"
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                <div>
                  <h3 className="text-xl font-black">Formulir Pesanan Web</h3>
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
                    Nama Klien / Perusahaan <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: PT Pratama Digital / Budi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Rincian Kebutuhan & Fitur <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Ceritakan gambaran website, jumlah halaman, atau referensi desain yang diinginkan..."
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
                    min="75000"
                    placeholder="Minimal Rp 75.000"
                    value={formData.offer}
                    onChange={(e) => setFormData({ ...formData, offer: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  {errorPrice && (
                    <p className="text-xs text-red-500 mt-1">Penawaran minimal adalah Rp 75.000</p>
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
