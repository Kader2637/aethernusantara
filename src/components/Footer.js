"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin, Sparkles, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Web Development", href: "/jasa/web" },
    { name: "Mobile App (iOS & Android)", href: "/jasa/mobile", isNew: true },
    { name: "UI/UX & Product Design", href: "/jasa/uiux" },
    { name: "Jastip Laptop & QC", href: "/jasa/laptop", isNew: true },
    { name: "Service HP Android", href: "/jasa/service-hp", isNew: true },
    { name: "Katalog Semua Jasa", href: "/jasa" },
  ];

  const quickLinks = [
    { name: "Beranda", href: "/" },
    { name: "Tentang Kami", href: "/about" },
    { name: "Portofolio & Template", href: "/portfolio" },
    { name: "Hubungi & Order", href: "/contact" },
  ];

  return (
    <footer className="w-full bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800 relative z-30 font-sans overflow-hidden transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-blue-600/5 blur-3xl pointer-events-none" />

      {/* Top CTA Banner */}
      <div className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-2">
              <Sparkles className="w-3 h-3" />
              Siap Bertransformasi Digital?
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Wujudkan ide produk & perbaikan perangkat Anda bersama AETHER NUSANTARA.
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-[#013494] hover:bg-[#012873] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-[#013494]/25 transition-all duration-200 active:scale-95 flex items-center gap-1.5"
            >
              Mulai Konsultasi
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/62895428183064"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-sm flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#013494] dark:text-blue-400" />
              <span>Hubungi</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#013494] to-cyan-500 p-[1.5px] shadow-md shadow-[#013494]/20">
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <img src="/logo.png" alt="Aether Logo" className="w-7 h-7 object-contain" />
                </div>
              </div>
              <div>
                <p className="text-base font-black tracking-wider text-slate-900 dark:text-white uppercase leading-none">
                  AETHER <span className="text-[#013494] dark:text-blue-400">NUSANTARA</span>
                </p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Creative Tech Studio
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mt-2">
              Ekosistem inovasi digital & teknologi Indonesia. Kami meramu arsitektur web modern, mobile app iOS & Android, UI/UX, jastip laptop terpercaya, hingga servis HP Android bergaransi.
            </p>

            <div className="flex items-center gap-3 mt-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#013494] dark:bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#013494] dark:bg-blue-400"></span>
              </span>
              <span>Open for New Projects & Service • 2026 Ready</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4">
              Navigasi
            </p>
            <ul className="space-y-2.5">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Multipage Links */}
          <div className="lg:col-span-3">
            <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4">
              Layanan Unggulan
            </p>
            <ul className="space-y-2.5">
              {services.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-1.5">
                      {item.name}
                      {item.isNew && (
                        <span className="text-[8px] bg-blue-600 text-white px-1.5 py-0.2 rounded-full font-bold">NEW</span>
                      )}
                    </span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Studio */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest mb-1">
              Studio & Kontak
            </p>
            <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span>Malang, Jawa Timur, Indonesia</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
              <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <a href="https://wa.me/62895428183064" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                +62 895-4281-83064
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
              <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <a href="mailto:aethernusantara@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                aethernusantara@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} <span className="font-bold text-slate-900 dark:text-slate-300">AETHER NUSANTARA</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in Malang, Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
