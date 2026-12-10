"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowUpRight, 
  ShoppingCart, 
  Sparkles, 
  ExternalLink, 
  Layers, 
  Globe, 
  Zap, 
  Filter 
} from "lucide-react";

const PortfolioSkeleton = () => {
  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 flex flex-col h-full animate-pulse shadow-sm">
      <div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-2xl mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent animate-shimmer" />
      </div>
      <div className="space-y-3 flex-1">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full w-1/4" />
        <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded-lg w-3/4" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
      </div>
      <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-2xl mt-8" />
    </div>
  );
};

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const filters = [
    { id: "all", label: "Semua Karya", count: "6" },
    { id: "innovation", label: "Inovasi & Riset", count: "3" },
    { id: "dijual", label: "Template Siap Pakai", count: "3" }
  ];

  const projects = [
    {
      id: 1,
      title: "Innovate OS",
      category: "innovation",
      tag: "Web Intelligence",
      tech: ["Next.js", "Tailwind", "Leaflet", "Supabase"],
      image: "/project/innovateos.png",
      link: "https://innovate-os.vercel.app/",
      desc: "Platform kecerdasan lingkungan & disaster simulation interaktif untuk edukasi emisi karbon nasional.",
      price: null
    },
    {
      id: 2,
      title: "TaniTrade",
      category: "innovation",
      tag: "Agriculture Marketplace",
      tech: ["React", "Tailwind", "Node.js", "Express"],
      image: "/project/tanitrade.png",
      link: "https://tanitrade.netlify.app/",
      desc: "Marketplace digital yang menghubungkan rantai pasok hasil pertanian lokal langsung ke pembeli komoditas.",
      price: null
    },
    {
      id: 3,
      title: "Green Guard",
      category: "innovation",
      tag: "Eco Tech & IoT",
      tech: ["Next.js", "Chart.js", "GeoJSON", "Tailwind"],
      image: "/project/greenguard.png",
      link: "https://green-guard-one.vercel.app/",
      desc: "Sistem monitoring digital keberlanjutan alam untuk perlindungan lingkungan hidup dan ekosistem hijau.",
      price: null
    },
    {
      id: 4,
      title: "Aurora Travel Agency",
      category: "dijual",
      tag: "Agency Template",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      image: "/project/auroratravel.png",
      link: "https://skypathtravel.netlify.app/",
      desc: "Website Agency Travel eksklusif dengan katalog destinasi interaktif dan form booking terhubung ke WhatsApp.",
      price: 850000
    },
    {
      id: 5,
      title: "IT Solutions House",
      category: "dijual",
      tag: "Corporate Template",
      tech: ["React.js", "Tailwind", "Responsive"],
      image: "/project/itdevsolutions.png",
      link: "https://it-dev-solutions.vercel.app/",
      desc: "Website landing page profesional untuk perusahaan IT, Konsultan Software, atau Startup Digital.",
      price: 650000
    },
    {
      id: 6,
      title: "EcoHacks UI System",
      category: "dijual",
      tag: "Hackathon & Event",
      tech: ["Next.js", "Tailwind", "UI Kit"],
      image: "/project/ecohacks.png",
      link: "https://ecohacksgreen.vercel.app/",
      desc: "Desain antarmuka bersih bertema keberlanjutan lingkungan untuk event hackathon atau pameran startup.",
      price: 550000
    }
  ];

  const handleBuy = (templateName, price) => {
    const formattedPrice = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
    const waText = `Halo tim AETHER NUSANTARA! 👋\n\nSaya tertarik untuk membeli Source Code Template website berikut:\n\n📂 Item: *${templateName}*\n💰 Harga: *${formattedPrice}*\n\nMohon instruksi pembayaran dan serah terima file source code. Terima kasih!`;
    window.open(`https://wa.me/62895428183064?text=${encodeURIComponent(waText)}`, "_blank");
  };

  const filteredProjects = projects.filter((p) => activeFilter === "all" || p.category === activeFilter);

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
          <span className="text-blue-600 dark:text-blue-400 font-bold">Portofolio & Produk</span>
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
          <Sparkles className="w-4 h-4" />
          Karya Digital & Template Siap Pakai
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-[1.05] mb-6"
        >
          PORTOFOLIO & <br />
          <span className="text-blue-600 dark:text-blue-400">
            PRODUK DIGITAL.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Koleksi proyek inovasi, web application, dan template website siap pakai yang dibangun dengan standar performa modern 2026.
        </motion.p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
                activeFilter === f.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <span>{f.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeFilter === f.id ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
              }`}>
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 2. PROJECTS GRID */}
      <section className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <PortfolioSkeleton key={n} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProjects.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  className="interactive-card rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                <div>
                  <div className="aspect-video relative overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-950/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-wider shadow-sm">
                      {item.tag}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0">
                  {item.price ? (
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                          Harga Template
                        </span>
                        <span className="text-lg font-black text-slate-900 dark:text-white">
                          {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(item.price)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleBuy(item.title, item.price)}
                        className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Beli</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#001f54] dark:text-blue-400 uppercase tracking-wider">
                        Live Project
                      </span>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>Kunjungi Web</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </main>
  );
}
