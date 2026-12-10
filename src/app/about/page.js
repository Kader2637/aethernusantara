"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Code2, 
  Cpu, 
  Palette, 
  Smartphone,
  Wrench,
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap,
  Globe
} from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      name: "Abdul Kader",
      role: "Fullstack Dev & Arsitek Utama",
      initials: "AK",
      desc: "Merancang arsitektur server-side yang tangguh, integrasi database skalabel, dan memastikan performa frontend Next.js & React berjalan super cepat dan teroptimasi.",
      skills: ["Next.js 16", "React 19", "Node.js", "PostgreSQL", "Supabase", "System Architecture"]
    },
    {
      name: "Ezequiel A.",
      role: "Mobile App & Frontend Dev",
      initials: "EA",
      desc: "Motor penggerak aplikasi mobile iOS & Android (React Native/Flutter), penulisan kode bersih, debugging, dan integrasi API yang ringan dan andal.",
      skills: ["React Native", "Flutter", "Tailwind CSS", "REST API", "Mobile Gestures"]
    },
    {
      name: "Rio Andhika",
      role: "UI/UX & Product Designer",
      initials: "RA",
      desc: "Menerjemahkan psikologi audiens ke dalam piksel desain Figma yang elegan, lalu menghidupkannya melalui koding frontend interaktif yang mulus.",
      skills: ["Figma Pro", "UI/UX Research", "Design System", "CSS Animation", "Prototyping"]
    },
    {
      name: "Viktorinus D.",
      role: "Hardware & QC Specialist",
      initials: "VD",
      desc: "Spesialis inspeksi hardware, stress test 50+ titik laptop, serta perbaikan modul LCD, baterai, dan kamera HP Android secara presisi.",
      skills: ["Hardware Inspection", "Thermal Stress Test", "Android Repair", "Soldering & Assembly"]
    }
  ];

  const coreValues = [
    {
      title: "Logika & Presisi",
      desc: "Kami percaya kode yang baik bukan hanya yang berjalan, namun yang terstruktur rapi, minim latensi, dan siap di-scale.",
      icon: Code2
    },
    {
      title: "Estetika Bertujuan",
      desc: "Desain visual bukan sekadar pemanis, tapi alat komunikasi yang menaikkan konversi bisnis dan memperkuat brand authority.",
      icon: Palette
    },
    {
      title: "Kecepatan Eksekusi",
      desc: "Waktu adalah aset berharga. Kami bekerja dengan alur agile yang memastikan pengiriman proyek selalu tepat waktu.",
      icon: Zap
    },
    {
      title: "Kemitraan & Garansi",
      desc: "Kami adalah mitra teknologi terpercaya yang mendampingi pertumbuhan produk Anda dengan garansi resmi pengerjaan.",
      icon: ShieldCheck
    }
  ];

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white pt-24 pb-24 transition-colors duration-300">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 tech-grid opacity-15 pointer-events-none z-0" />
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[650px] h-[550px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Breadcrumb */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <span>/</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold">Tentang Kami</span>
        </div>
      </div>

      {/* 1. HERO SECTION - Instant Animated Entrance (No scroll required!) */}
      <section className="relative z-10 pt-10 pb-20 px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-4 h-4" />
          Tentang AETHER NUSANTARA
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          BUKAN HANYA KODE, <br />
          <span className="text-blue-600 dark:text-blue-400">
            KAMI MEMBANGUN DAMPAK.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          AETHER NUSANTARA adalah studio teknologi dan agensi inovasi digital berbasis di Malang, Indonesia. Kami menghubungkan keunggulan komputasi modern dengan estetika desain kelas dunia dan layanan hardware terpercaya.
        </motion.p>
      </section>

      {/* 2. PHILOSOPHY & STORY */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
              01 — Filosofi Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase italic mb-6 leading-tight">
              Dimana Logika Bertemu Dengan Estetika
            </h2>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                Lahir di Kota Malang, AETHER NUSANTARA dibangun dengan visi menyatukan talenta rekayasa perangkat lunak dan kepekaan visual interaktif dalam satu studio terintegrasi.
              </p>
              <p>
                Kami melayani perancangan website berkinerja tinggi, aplikasi mobile iOS & Android, sistem UI/UX di Figma, hingga pendampingan jastip pembelian laptop berkondisi prima dan servis HP Android dengan transparansi penuh.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-sm">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Studio Malang</p>
                  <p className="text-[10px] text-slate-400">Jawa Timur, Indonesia</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-sm">
                <Globe className="w-5 h-5 text-[#001f54] dark:text-blue-400" />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Jangkauan Nasional</p>
                  <p className="text-[10px] text-slate-400">Seluruh Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white mb-2">{val.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ROSTER TIM INTI */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-20 border-t border-slate-200 dark:border-slate-800">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
            02 — Tim Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase italic">
            Talenta di Balik Aether
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Praktisi yang berkomitmen menghadirkan kualitas terbaik pada setiap baris kode dan perangkat yang kami tangani.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="interactive-card p-6 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-black text-lg flex items-center justify-center mb-6 shadow-sm border border-slate-200 dark:border-slate-700">
                  {member.initials}
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-4">{member.role}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {member.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {member.skills.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BOTTOM ACTION */}
      <section className="relative z-10 px-6 lg:px-12 max-w-5xl mx-auto py-16 text-center">
        <div className="rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 sm:p-14 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-black uppercase italic mb-4">
            Ingin Berkolaborasi Bersama Kami?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8">
            Pintu studio kami selalu terbuka untuk ide inovatif, kemitraan bisnis, maupun konsultasi kebutuhan teknologi Anda.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center gap-2"
            >
              <span>Hubungi Tim Kami</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
