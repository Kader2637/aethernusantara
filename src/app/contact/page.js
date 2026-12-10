"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Send, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2,
  PhoneCall
} from "lucide-react";

export default function ContactPage() {
  const [activeService, setActiveService] = useState("Web Development");
  const [formData, setFormData] = useState({ name: "", email: "", message: "", budget: "" });

  const services = [
    "Web Development",
    "Mobile App Development",
    "UI/UX & Product Design",
    "Jastip Pembelian Laptop",
    "Service HP Android",
    "Konsultasi / Kemitraan Khusus"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const budgetText = formData.budget ? `\n💰 *Estimasi Anggaran:* ${formData.budget}` : "";
    const waText = `Halo tim AETHER NUSANTARA! 👋\n\n*NEW PROJECT / SERVICE INQUIRY*\n----------------------------------\n👤 *Nama Klien:* ${formData.name}\n📧 *Email:* ${formData.email}\n🛠️ *Layanan Dipilih:* ${activeService}${budgetText}\n\n*PESAN & DETAIL KEBUTUHAN:*\n${formData.message}\n----------------------------------\nMohon info ketersediaan dan respon selanjutnya. Terima kasih!`;
    window.open(`https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`, "_blank");
  };

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-24 pb-24 transition-colors duration-300">
      {/* Ambient background glows */}
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[650px] h-[550px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">Hubungi Kami</span>
        </div>
      </div>

      {/* 1. HERO SECTION - Instant Animated Entrance (No scroll required!) */}
      <section className="relative z-10 pt-10 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-4 h-4" />
          Mulai Konsultasi & Kolaborasi
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          MARI KITA <br />
          <span className="text-blue-600 dark:text-blue-400">
            BERKOLABORASI.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
        >
          Punya ide website, mobile app, desain UI/UX, butuh jastip laptop, atau servis HP Android? Isi formulir di bawah ini atau chat langsung via WhatsApp untuk respon cepat.
        </motion.p>
      </section>

      {/* 2. SPLIT LAYOUT: INFO & FORM */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Details & Studio Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
                  Komunikasi Cepat
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
                  Terhubung Langsung
                </h3>

                <div className="space-y-4">
                  <a
                    href="https://wa.me/62895428183064"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-card flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        WhatsApp Hotline
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        +62 895-4281-83064
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:aethernusantara@gmail.com"
                    className="interactive-card flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Email Resmi
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        aethernusantara@gmail.com
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Lokasi Studio
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        Malang, Jawa Timur, Indonesia
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#001f54] dark:text-blue-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Jam Operasional
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        Senin - Sabtu: 08.00 - 21.00 WIB
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Card */}
              <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
                <h4 className="text-lg font-black uppercase italic mb-3">
                  Mengapa Diskusi Bersama Kami?
                </h4>
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#001f54] dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>Konsultasi awal & diagnosa kebutuhan 100% gratis</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#001f54] dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>Transparansi estimasi biaya tanpa biaya tersembunyi</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#001f54] dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>Garansi kualitas, revisi kode, & garansi sparepart</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Brief Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
                Formulir Brief
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                Kirim Rencana Kebutuhan
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-8">
                Pilih kategori layanan, isi detailnya, dan form akan otomatis terformat rapi untuk dikirimkan ke WhatsApp tim kami.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service Selector Chips */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                    Pilih Layanan Utama <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {services.map((svc, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setActiveService(svc)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-center border ${
                          activeService === svc
                            ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                            : "bg-slate-50 dark:bg-slate-950/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                        }`}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Nama Anda / Instansi <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Rian / PT Inovasi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Alamat Email (Opsional)
                    </label>
                    <input
                      type="email"
                      placeholder="email@anda.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Perkiraan Anggaran / Budget (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Rp 500rb - 2 Juta / Fleksibel"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Detail Kebutuhan Proyek / Service <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Ceritakan gambaran sistem web/app yang diinginkan, kriteria hunting laptop, atau keluhan kerusakan HP..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Hubungi</span>
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-2.5">
                    Pesan brief Anda akan langsung terkirim ke customer service kami.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
