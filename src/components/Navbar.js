"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { 
  Globe, 
  Smartphone,
  Palette, 
  Laptop, 
  Wrench,
  ArrowRight, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  Phone, 
  Mail,
  Sun, 
  Moon,
  Send,
  Github,
  Linkedin,
  Instagram
} from "lucide-react";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const services = [
    {
      name: "Web Development",
      desc: "Landing Page, Company Profile, Web Apps & E-Commerce berkecepatan tinggi.",
      href: "/jasa/web",
      icon: Globe,
      tag: "Next.js & Supabase"
    },
    {
      name: "Mobile App Development",
      desc: "Aplikasi native iOS & Android dengan React Native & Flutter modern.",
      href: "/jasa/mobile",
      icon: Smartphone,
      tag: "iOS & Android"
    },
    {
      name: "UI/UX & Product Design",
      desc: "Antarmuka intuitif, Figma Prototype & Design System berstandar global.",
      href: "/jasa/uiux",
      icon: Palette,
      tag: "Figma Pro"
    },
    {
      name: "Jastip Laptop & QC",
      desc: "Jasa titip, inspeksi 50+ titik QC, hunting unit koding/desain bebas zonk.",
      href: "/jasa/laptop",
      icon: Laptop,
      tag: "QC 50+ Titik",
      isNew: true
    },
    {
      name: "Service HP Android",
      desc: "Ganti LCD Original/OLED, ganti baterai health 100%, & ganti modul kamera bergaransi.",
      href: "/jasa/service-hp",
      icon: Wrench,
      tag: "LCD, Baterai, Kamera",
      isNew: true
    }
  ];

  return (
    <>
      {/* FIXED HEADER: Permanently pinned to the top of the viewport */}
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        {/* 1. TOP MICRO-BAR: SCROLLABLE WITH DEEP NAVY BLUE #001f54 (Collapses & hides smoothly on scroll) */}
        <div
          className={`hidden md:flex items-center justify-between px-6 lg:px-12 text-[11px] text-blue-100 bg-[#001f54] border-b border-[#00163d] transition-all duration-300 overflow-hidden ${
            scrolled
              ? "max-h-0 py-0 opacity-0 -translate-y-full border-none"
              : "max-h-12 py-2 opacity-100 translate-y-0"
          }`}
        >
          {/* Left: Social Icons */}
          <div className="flex items-center gap-3">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors">
              <Github className="w-3.5 h-3.5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-rose-300 transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <span className="text-blue-300/40">|</span>
            <span className="font-semibold text-blue-100">
              Malang, Jawa Timur, Indonesia
            </span>
          </div>

          {/* Right: Email, WhatsApp, and Theme Switcher */}
          <div className="flex items-center gap-5">
            <a
              href="mailto:aethernusantara@gmail.com"
              className="flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-300" />
              <span>aethernusantara@gmail.com</span>
            </a>

            <a
              href="https://wa.me/62895428183064"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white hover:text-cyan-200 transition-colors font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-300" />
              <span>Hubungi</span>
            </a>

            {/* Theme Switcher */}
            {mounted && (
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00163d] border border-blue-400/25 text-white hover:bg-[#000f2b] transition-colors shadow-2xs"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="w-3 h-3 text-amber-300" />
                    <span className="text-[10px] font-bold">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3 h-3 text-cyan-300" />
                    <span className="text-[10px] font-bold">Dark</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 2. MAIN NAVBAR: FIXED CONTAINER */}
        <div className="w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-2.5 sm:py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#001f54] p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-[#001f54]/20 shrink-0">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden">
              <img
                src="/logo.png"
                alt="AETHER NUSANTARA"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain drop-shadow"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1 leading-none">
              <span className="text-sm sm:text-base font-black tracking-wider text-slate-900 dark:text-white uppercase font-sans">
                AETHER
              </span>
              <span className="text-sm sm:text-base font-black tracking-wider text-[#001f54] dark:text-blue-400 uppercase">
                NUSANTARA
              </span>
            </div>
            <span className="hidden sm:block text-[9px] font-bold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase mt-1">
              Creative Tech Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <Link
            href="/"
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              pathname === "/"
                ? "text-[#001f54] dark:text-blue-400 font-black"
                : "text-slate-700 dark:text-slate-300 hover:text-[#001f54] dark:hover:text-blue-400"
            }`}
          >
            Beranda
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <Link
              href="/jasa"
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-1.5 ${
                pathname.startsWith("/jasa")
                  ? "text-[#001f54] dark:text-blue-400 font-black"
                  : "text-slate-700 dark:text-slate-300 hover:text-[#001f54] dark:hover:text-blue-400"
              }`}
            >
              <span>Layanan</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isServicesOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* Mega Dropdown Menu */}
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[560px] p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl z-50"
                >
                  <div className="flex items-center justify-between pb-2.5 px-2 border-b border-slate-100 dark:border-slate-800 mb-2">
                    <span className="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
                      5 Pilar Solusi
                    </span>
                    <Link
                      href="/jasa"
                      className="text-[11px] font-bold text-[#001f54] dark:text-blue-400 hover:underline flex items-center gap-1"
                    >
                      Buka Katalog Lengkap
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5">
                    {services.map((svc, idx) => {
                      const Icon = svc.icon;
                      const isCurrent = pathname === svc.href;
                      return (
                        <Link
                          key={idx}
                          href={svc.href}
                          className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all duration-200 group ${
                            isCurrent
                              ? "bg-blue-50 dark:bg-slate-900 border-[#001f54]/40 text-[#001f54] dark:text-blue-400 font-bold"
                              : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:border-slate-200 dark:hover:border-slate-800"
                          }`}
                        >
                          <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[#001f54] dark:text-blue-400 shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-slate-900 dark:text-white group-hover:text-[#001f54] dark:group-hover:text-blue-400 transition-colors">
                                {svc.name}
                              </span>
                              {svc.isNew && (
                                <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-[#001f54]/15 text-[#001f54] dark:text-blue-400">
                                  NEW
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                              {svc.desc}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#001f54] dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all self-center" />
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/portfolio"
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              pathname.startsWith("/portfolio")
                ? "text-[#001f54] dark:text-blue-400 font-black"
                : "text-slate-700 dark:text-slate-300 hover:text-[#001f54] dark:hover:text-blue-400"
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/about"
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              pathname.startsWith("/about")
                ? "text-[#001f54] dark:text-blue-400 font-black"
                : "text-slate-700 dark:text-slate-300 hover:text-[#001f54] dark:hover:text-blue-400"
            }`}
          >
            Tentang Kami
          </Link>

          <Link
            href="/contact"
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              pathname.startsWith("/contact")
                ? "text-[#001f54] dark:text-blue-400 font-black"
                : "text-slate-700 dark:text-slate-300 hover:text-[#001f54] dark:hover:text-blue-400"
            }`}
          >
            Kontak
          </Link>
        </nav>

        {/* Right CTA Button & Mobile Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Theme Toggle */}
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 active:scale-95 transition-all shadow-2xs"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          )}

          {/* Mobile WhatsApp Quick Action */}
          <a
            href="https://wa.me/62895428183064"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden w-8 h-8 rounded-xl bg-[#001f54] text-white flex items-center justify-center shadow-md shadow-[#001f54]/30 active:scale-95 transition-all"
            aria-label="Hubungi WhatsApp"
          >
            <Send className="w-3.5 h-3.5 rotate-45" />
          </a>

          {/* Desktop Right CTA Button (Deep Navy #001f54) */}
          <a
            href="https://wa.me/62895428183064"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#001f54] hover:bg-[#001438] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-[#001f54]/30 transition-all duration-200 active:scale-95 group"
          >
            <span>Hubungi</span>
            <div className="w-7 h-7 rounded-full bg-white text-[#001f54] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <Send className="w-3.5 h-3.5 rotate-45" />
            </div>
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 active:scale-95 transition-transform"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
        </div>
      </div>
    </div>

      {/* 3. MOBILE MENU DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[320px] sm:max-w-sm bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto shadow-2xl text-slate-900 dark:text-slate-100"
            >
              <div className="space-y-5 pt-2">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#001f54] p-[1px] flex items-center justify-center">
                      <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[7px] flex items-center justify-center overflow-hidden">
                        <img src="/logo.png" alt="Logo" className="w-5 h-5 object-contain" />
                      </div>
                    </div>
                    <span className="font-black text-xs sm:text-sm uppercase tracking-wider">AETHER NUSANTARA</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {mounted && (
                      <button
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
                      >
                        {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
                      </button>
                    )}
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Mobile Nav Links */}
                <div className="flex flex-col space-y-1">
                  {[
                    { name: "Beranda", href: "/" },
                    { name: "Portfolio", href: "/portfolio" },
                    { name: "Tentang Kami", href: "/about" },
                    { name: "Kontak", href: "/contact" }
                  ].map((item, idx) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                          active
                            ? "bg-[#001f54] text-white shadow-md shadow-[#001f54]/30"
                            : "hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <span>{item.name}</span>
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile Services List */}
                <div className="pt-2">
                  <div className="flex items-center justify-between px-1 mb-2.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      5 Pilar Layanan
                    </span>
                    <Link
                      href="/jasa"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-xs font-bold text-[#001f54] dark:text-blue-400"
                    >
                      Semua Jasa →
                    </Link>
                  </div>

                  <div className="space-y-1.5">
                    {services.map((item, idx) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={idx}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                            active
                              ? "bg-[#001f54]/10 dark:bg-slate-900 border-[#001f54]/40 text-[#001f54] dark:text-blue-400 font-bold"
                              : "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900"
                          }`}
                        >
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-white dark:bg-slate-800 text-[#001f54] dark:text-blue-400 border border-slate-200 dark:border-slate-700">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-xs font-bold leading-tight truncate text-slate-900 dark:text-white">{item.name}</p>
                              {item.isNew && (
                                <span className="text-[7px] bg-[#001f54] text-white px-1.5 py-0.2 rounded-full font-black uppercase">NEW</span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{item.tag}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile CTA */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-4 space-y-2.5">
                <div className="flex items-center justify-around py-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <a href="tel:+62895428183064" className="flex items-center gap-1 hover:text-[#001f54] dark:hover:text-blue-400">
                    <Phone className="w-3 h-3 text-[#001f54] dark:text-blue-400" />
                    <span>0895-4281-83064</span>
                  </a>
                  <span>•</span>
                  <a href="mailto:aethernusantara@gmail.com" className="flex items-center gap-1 hover:text-[#001f54] dark:hover:text-blue-400">
                    <Mail className="w-3 h-3 text-[#001f54] dark:text-blue-400" />
                    <span>Email</span>
                  </a>
                </div>
                <a
                  href="https://wa.me/62895428183064"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#001f54] hover:bg-[#001438] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#001f54]/30 active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4 rotate-45" />
                  Hubungi
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>

    {/* Fixed Navbar Spacer: Keeps page content from being hidden behind fixed navbar */}
    <div className="h-[64px] md:h-[98px] pointer-events-none" />
  </>
  );
}
