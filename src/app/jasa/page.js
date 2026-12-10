"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Globe, 
  Smartphone,
  Palette, 
  Laptop, 
  Wrench, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Zap, 
  MessageSquare,
  Send
} from "lucide-react";

export default function JasaHubPage() {
  const topServices = [
    {
      id: "web",
      title: "Web Development",
      subtitle: "Arsitektur Kode Cepat, Responsif & Skalabel",
      desc: "Layanan pembuatan website kustom dengan teknologi mutakhir: Next.js 16, React 19, Tailwind CSS, hingga database Supabase. Dari landing page berkonversi tinggi, company profile interaktif, hingga web app dashboard yang kompleks.",
      icon: Globe,
      color: "from-[#001f54] to-indigo-600",
      accentBg: "bg-[#001f54]/10 border-[#001f54]/20 text-[#001f54] dark:text-blue-400",
      href: "/jasa/web",
      priceStart: "Rp 75.000",
      badge: "Arsitektur Modern",
      features: [
        "Landing page & Company Profile modern",
        "E-Commerce & Sistem WhatsApp Catalog",
        "Web App Dashboard & Sistem Kasir (POS)",
        "SEO Friendly & Skor PageSpeed 95+"
      ]
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      subtitle: "Aplikasi Native iOS & Android Responsif",
      desc: "Pengembangan aplikasi mobile lintas platform dengan performa tinggi menggunakan React Native & Flutter. Gestur halus 60fps, integrasi API cloud realtime, push notification, dan panduan lolos rilis Play Store / App Store.",
      icon: Smartphone,
      color: "from-[#001f54] to-cyan-500",
      accentBg: "bg-[#001f54]/10 border-[#001f54]/20 text-[#001f54] dark:text-blue-400",
      href: "/jasa/mobile",
      priceStart: "Rp 150.000",
      badge: "Cross-Platform",
      features: [
        "Aplikasi MVP Cepat (React Native / Flutter)",
        "Toko Online & E-Commerce Mobile App",
        "Integrasi Supabase, REST API & Push Notification",
        "Support Publikasi ke Play Store & App Store"
      ]
    },
    {
      id: "uiux",
      title: "UI/UX & Product Design",
      subtitle: "Antarmuka Indah Berbasis Psikologi Pengguna",
      desc: "Desain visual produk digital yang dirancang di Figma dengan standar sistem desain internasional. Kami mengubah ide abstrak menjadi rancangan interaktif siap koding dengan pengalaman pengguna yang intuitif dan retensi tinggi.",
      icon: Palette,
      color: "from-slate-700 to-slate-900",
      accentBg: "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200",
      href: "/jasa/uiux",
      priceStart: "Rp 100.000",
      badge: "Desain Eksklusif",
      features: [
        "Desain Antarmuka Mobile App iOS & Android",
        "UI Dashboard SaaS & Admin Management",
        "Clickable Prototype di Figma untuk Demo",
        "Design System Lengkap (Variables & Auto-layout)"
      ]
    }
  ];

  const bottomServices = [
    {
      id: "laptop",
      title: "Jastip Pembelian Laptop & QC",
      subtitle: "Inspeksi 50+ Titik Pengujian Bebas Zonk",
      desc: "Layanan jasa titip dan pendampingan pembelian laptop bekas maupun baru. Kami menguji kondisi layar (dead pixel/bleeding), kesehatan baterai, thermal throttling, SSD health, keyboard, hingga negosiasi harga termurah.",
      icon: Laptop,
      color: "from-[#001f54] to-sky-500",
      accentBg: "bg-[#001f54]/10 border-[#001f54]/20 text-[#001f54] dark:text-blue-400",
      href: "/jasa/laptop",
      priceStart: "Rp 50.000",
      badge: "Layanan Populer",
      features: [
        "Pemeriksaan 50+ titik pengujian hardware",
        "Hunting unit laptop second COD / Marketplace",
        "Jastip unit baru garansi resmi distributor",
        "Upgrade RAM, SSD NVMe, & Repaste thermal"
      ]
    },
    {
      id: "service-hp",
      title: "Service HP Android Bergaransi",
      subtitle: "Ganti LCD, Ganti Baterai & Ganti Kamera",
      desc: "Layanan perbaikan teknis HP Android spesifik: khusus penggantian LCD Original/OLED, baterai baru Health 100%, dan modul kamera depan/belakang jernih bergaransi.",
      icon: Wrench,
      color: "from-slate-800 to-[#001f54]",
      accentBg: "bg-[#001f54]/10 border-[#001f54]/20 text-[#001f54] dark:text-blue-400",
      href: "/jasa/service-hp",
      priceStart: "Rp 100.000",
      badge: "LCD • Baterai • Kamera",
      features: [
        "Ganti LCD Original & OLED Bergaransi",
        "Ganti Baterai Health 100% (Grade-A Original)",
        "Ganti Modul Kamera Depan & Belakang",
        "Pengerjaan Cepat, Rapi & Bergaransi"
      ]
    }
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Konsultasi & Brief",
      desc: "Diskusikan tujuan, target fitur, spesifikasi proyek, atau kriteria gadget Anda via WhatsApp."
    },
    {
      step: "02",
      title: "Blueprint & Diagnosa",
      desc: "Kami merancang konsep awal, estimasi biaya transparan, prototype visual, atau analisa kerusakan."
    },
    {
      step: "03",
      title: "Eksekusi & Development",
      desc: "Tim ahli mengerjakan baris kode efisien, slicing desain pixel-perfect, atau penggantian part presisi."
    },
    {
      step: "04",
      title: "Quality Check & Uji Fungsi",
      desc: "Uji coba menyeluruh dan verifikasi fungsi sebelum diserahkan untuk memastikan hasil terbaik."
    },
    {
      step: "05",
      title: "Serah Terima & Garansi",
      desc: "Penyerahan source code lengkap, file master, atau unit gadget siap pakai bergaransi resmi."
    }
  ];

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-20 pb-20 transition-colors duration-300">
      {/* Ambient background lights */}
      <div className="fixed inset-0 pointer-events-none z-0 tech-grid opacity-15" />
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#001f54]/12 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* 1. HERO SECTION - Instant Animated Entrance */}
      <section className="relative z-10 pt-16 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#001f54]/10 border border-[#001f54]/20 text-[#001f54] dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Ekosistem 5 Pilar Layanan Digital & Hardware
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white uppercase italic leading-[1.05] mb-6"
        >
          KATALOG <br />
          <span className="text-[#001f54] dark:text-blue-400">
            LAYANAN & SOLUSI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Pilih pilar solusi Anda. Setiap layanan dirancang secara multipage dengan rincian fitur, estimasi harga transparan, dan formulir order langsung ke WhatsApp.
        </motion.p>

        {/* Quick Highlights Pills */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-2xs">
            <Zap className="w-4 h-4 text-blue-500" />
            <span>Pengerjaan Cepat & Presisi</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#001f54] dark:text-blue-400" />
            <span>Garansi Kualitas & QC</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-2xs">
            <Layers className="w-4 h-4 text-cyan-500" />
            <span>Multi-halaman Lengkap</span>
          </div>
        </motion.div>
      </section>

      {/* 2. SERVICES LISTING: 3 SEJAJAR DI ATAS + 2 DI TENGAH */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-12">
        {/* Row 1: 3 Cards Sejajar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-[#001f54]/40 p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#001f54]/10 dark:bg-[#001f54]/25 text-[#001f54] dark:text-blue-400 border border-[#001f54]/20 dark:border-[#001f54]/30 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${service.accentBg}`}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  <div className="space-y-1.5 mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Mulai Dari
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      {service.priceStart}
                    </span>
                  </div>
                  <Link
                    href={service.href}
                    className="px-4 py-2 rounded-full bg-[#001f54] hover:bg-[#012873] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-[#001f54]/25 active:scale-95 transition-all"
                  >
                    <span>Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Row 2: 2 Cards DI TENGAH (Centered) */}
        <div className="flex flex-col md:flex-row justify-center gap-6 mt-6">
          {bottomServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                className="w-full md:w-[calc((100%-3rem)/3)] rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-[#001f54]/40 p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#001f54]/10 dark:bg-[#001f54]/25 text-[#001f54] dark:text-blue-400 border border-[#001f54]/20 dark:border-[#001f54]/30 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${service.accentBg}`}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  <div className="space-y-1.5 mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                      Mulai Dari
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      {service.priceStart}
                    </span>
                  </div>
                  <Link
                    href={service.href}
                    className="px-4 py-2 rounded-full bg-[#001f54] hover:bg-[#012873] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-[#001f54]/25 active:scale-95 transition-all"
                  >
                    <span>Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. WORKFLOW TIMELINE */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-20 border-t border-slate-200 dark:border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#001f54] dark:text-blue-400 bg-[#001f54]/10 dark:bg-[#001f54]/20 px-3.5 py-1.5 rounded-full border border-[#001f54]/20 dark:border-[#001f54]/30">
            Proses Eksekusi
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 uppercase italic">
            Bagaimana Kami Bekerja
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Alur kerja terstruktur untuk memastikan setiap detail selesai tepat waktu dengan kualitas tertinggi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {workflowSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl relative flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
            >
              <div>
                <span className="text-3xl font-black text-[#001f54] dark:text-blue-400 block mb-4 font-mono">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="relative z-10 px-6 lg:px-12 max-w-5xl mx-auto py-16 text-center">
        <div className="rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-black uppercase italic mb-4">
            Punya Kebutuhan atau Masalah Khusus?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8">
            Kami siap mewujudkan kebutuhan proyek website, mobile app, desain UI/UX, jastip laptop, atau reparasi HP Android Anda. Diskusikan langsung via WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-black text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Kirim Brief Proyek
            </Link>
            <a
              href="https://wa.me/62895428183064"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-[#001f54] hover:bg-[#002266] text-white font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-[#001f54]/30 flex items-center gap-2"
            >
              <Send className="w-4 h-4 rotate-45" />
              <span>Hubungi</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
