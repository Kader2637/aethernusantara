"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { activateOnKeyboard } from "@/lib/keyboardActivation";
import { useEscapeDismiss } from "@/hooks/useEscapeDismiss";
import { 
  Wrench, 
  Send, 
  X, 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowUpRight,
  BatteryCharging,
  Camera,
  Tv,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";

export default function JasaServiceHpPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEscapeDismiss(isModalOpen, setIsModalOpen);
  const [selectedService, setSelectedService] = useState({ title: "", price: 0 });
  const [formData, setFormData] = useState({ name: "", phoneModel: "", desc: "", offer: "" });
  const [errorPrice, setErrorPrice] = useState(false);

  // Strictly the 3 requested services: Ganti LCD, Ganti Baterai, Ganti Kamera
  const services = [
    { 
      id: 1, 
      title: "Ganti LCD & Touchscreen", 
      type: "Layar & Display OLED/IPS", 
      icon: <Tv className="w-6 h-6 text-[#001f54] dark:text-blue-400" />,
      price: 150000, 
      desc: "Solusi layar retak, garis hijau/putih, tompel hitam, atau touch macet. Menggunakan sparepart presisi bergaransi dengan pengeleman rapi.", 
      features: [
        "Layar Original / OLED Grade A",
        "Touchscreen Responsif 60-120Hz",
        "Pengeleman Frame Presisi & Rapi",
        "Garansi Layar & Pemasangan"
      ]
    },
    { 
      id: 2, 
      title: "Ganti Baterai Original", 
      type: "Daya & Health 100%", 
      icon: <BatteryCharging className="w-6 h-6 text-[#001f54] dark:text-blue-400" />,
      price: 100000, 
      desc: "Atasi baterai kembung, boros drop drastis, atau mati mendadak saat 20%. Sel baterai Grade-A dengan proteksi IC original anti-panas.", 
      features: [
        "Baterai Health 100% Baru",
        "Proteksi IC Overcharge & Panas",
        "Daya Tahan Awet Seharian",
        "Garansi Baterai Anti Kembung"
      ]
    },
    { 
      id: 3, 
      title: "Ganti Modul Kamera", 
      type: "Kamera Depan / Belakang", 
      icon: <Camera className="w-6 h-6 text-[#001f54] dark:text-blue-400" />,
      price: 120000, 
      desc: "Perbaikan kamera buram, getar OIS rusak, autofokus macet, atau penggantian modul kamera depan/belakang kembali jernih seperti baru.", 
      features: [
        "Modul Kamera Original Jernih",
        "Autofokus & OIS Berfungsi Normal",
        "Pembersihan Lensa Bebas Debu",
        "Garansi Sensor & Hasil Foto"
      ]
    }
  ];

  const supportedBrands = [
    "Samsung Galaxy", "Xiaomi / Redmi / Poco", "Oppo & Realme", "Vivo & iQOO", "Infinix & Tecno", "Google Pixel", "Asus ROG Phone"
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
  };

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setFormData({ 
      ...formData, 
      offer: service.price 
    });
    setErrorPrice(false);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const offerValue = parseInt(formData.offer);

    if (offerValue < 50000) {
      setErrorPrice(true);
      return;
    }

    const priceText = formatPrice(offerValue);

    const waText = `Halo teknisi AETHER NUSANTARA! 👋\n\nSaya ingin service *HP Android*:\n🛠️ *Jenis Layanan:* ${selectedService.title}\n👤 *Nama:* ${formData.name}\n📱 *Merek & Tipe HP:* ${formData.phoneModel}\n📝 *Gejala Kerusakan:* ${formData.desc}\n💰 *Estimasi Biaya:* ${priceText}\n\nMohon konfirmasi ketersediaan part dan estimasi pengerjaannya. Terima kasih!`;
    const waUrl = `https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`;
    
    window.open(waUrl, "_blank");
    setIsModalOpen(false);
  };

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-[#001f54] selection:text-white pt-24 pb-24 transition-colors duration-300">
      {/* Ambient background glows */}
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#001f54]/10 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-[#001f54] dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/jasa" className="hover:text-[#001f54] dark:hover:text-blue-400 transition-colors">Layanan</Link>
          <span>/</span>
          <span className="text-[#001f54] dark:text-blue-400 font-bold">Service HP Android</span>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative z-10 pt-10 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#001f54]/10 border border-[#001f54]/20 text-[#001f54] dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Wrench className="w-4 h-4" />
          Spesialis Reparasi Hardware HP Android
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          SERVICE HP ANDROID <br />
          <span className="text-[#001f54] dark:text-blue-400">
            LCD • BATERAI • KAMERA
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Layanan spesialis perbaikan hardware HP Android terpercaya dan bergaransi: Khusus penggantian LCD touchscreen Original/OLED, baterai baru Health 100%, dan modul kamera depan/belakang jernih.
        </motion.p>

        {/* Brand chips */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {supportedBrands.map((brand, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 shadow-sm">
              {brand}
            </span>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <Zap className="w-3.5 h-3.5 text-[#001f54] dark:text-blue-400" />
            <span>Pengerjaan Cepat & Presisi</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#001f54] dark:text-blue-400" />
            <span>Garansi Part & Bebas Masalah</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" />
            <span>Diagnosa Transparan</span>
          </div>
        </div>
      </section>

      {/* 2. THE 3 SERVICES GRID (3 Sejajar) */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.985 }}
              role="button"
              tabIndex={0}
              aria-label={`Pilih layanan ${svc.title}`}
              onClick={() => handleOpenModal(svc)}
              onKeyDown={(event) => activateOnKeyboard(event, () => handleOpenModal(svc))}
              className="interactive-card rounded-3xl p-8 flex flex-col justify-between border bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-[#001f54]/60 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#001f54]/10 dark:bg-[#001f54]/25 border border-[#001f54]/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {svc.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[#001f54]/10 text-[#001f54] dark:text-blue-400 border border-[#001f54]/20">
                    {svc.type}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-[#001f54] dark:group-hover:text-blue-400 transition-colors">
                  {svc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {svc.desc}
                </p>

                {/* Feature Checklist */}
                <div className="space-y-2 mb-8 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {svc.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#001f54] dark:text-blue-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    Estimasi Mulai
                  </span>
                  <span className="text-xl font-black text-slate-900 dark:text-white">
                    {formatPrice(svc.price)}
                  </span>
                </div>
                <div className="px-4 py-2 rounded-full bg-[#001f54] group-hover:bg-[#002266] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-[#001f54]/25 transition-colors">
                  <span>Konsultasi</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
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
              aria-label="Formulir servis HP Android"
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-slate-900 dark:text-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                <div>
                  <h3 className="text-xl font-black">Formulir Servis HP Android</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Layanan: <span className="text-[#001f54] dark:text-blue-400 font-bold">{selectedService.title}</span></p>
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
                    Nama Pemilik HP <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Dimas Wahyu"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#001f54] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Merek & Tipe HP Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Xiaomi Redmi Note 12 / Samsung A54 5G"
                    value={formData.phoneModel}
                    onChange={(e) => setFormData({ ...formData, phoneModel: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#001f54] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Detail Kerusakan / Gejala <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Ceritakan gejalanya (misal: layar jatuh retak, baterai drop cepat habis, modul kamera buram)..."
                    value={formData.desc}
                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#001f54] transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Estimasi Biaya Mulai (Rp) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="50000"
                    value={formData.offer}
                    onChange={(e) => setFormData({ ...formData, offer: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-[#001f54] transition-colors"
                  />
                  {errorPrice && (
                    <p className="text-xs text-red-500 mt-1">Estimasi minimal adalah Rp 50.000</p>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#001f54] hover:bg-[#002266] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#001f54]/30 active:scale-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Hubungi Teknisi</span>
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
