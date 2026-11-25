"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import {
  Globe,
  Smartphone,
  Palette,
  Laptop,
  Wrench,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
  Code2,
  Cpu,
  CheckCircle2,
  Star,
  Terminal,
  Send,
  Briefcase,
  ChevronDown
} from "lucide-react";

// Canvas Particle & Smoke Effect for 3D Visual
function SmokeEffect({ rocketRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let t = 0;
    const particles = [];

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class SmokeParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.angle = 2.3 + (Math.random() - 0.5) * 0.6;
        this.speed = 1.0 + Math.random() * 2.0;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.size = 6 + Math.random() * 8;
        this.maxSize = 60 + Math.random() * 30;
        this.opacity = 0.35 + Math.random() * 0.25;
        this.life = 0;
        this.maxLife = 50 + Math.random() * 20;
        const blueHue = Math.random() > 0.4 ? 215 : 200;
        this.color = `hsla(${blueHue}, 90%, 70%, `;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.size += (this.maxSize - this.size) * 0.04;
        this.life++;
        this.opacity = Math.max(0, 1 - this.life / this.maxLife) * 0.4;
      }

      draw(ctx) {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          this.x, this.y, this.size * 0.05,
          this.x, this.y, this.size
        );
        gradient.addColorStop(0, this.color + this.opacity + ")");
        gradient.addColorStop(0.5, this.color + this.opacity * 0.3 + ")");
        gradient.addColorStop(1, this.color + "0)");
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const animate = () => {
      t++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (rocketRef && rocketRef.current) {
        const rocketRect = rocketRef.current.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        const rx = rocketRect.left - canvasRect.left + rocketRect.width / 2;
        const ry = rocketRect.top - canvasRect.top + rocketRect.height / 2;
        const ex = rx - rocketRect.width * 0.16;
        const ey = ry + rocketRect.height * 0.22;

        if (t % 2 === 0) {
          particles.push(new SmokeParticle(ex, ey));
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.opacity <= 0.01 || p.life >= p.maxLife) {
          particles.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [rocketRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full z-0" />;
}

// 2026 Typewriter Effect Component
function TypewriterServices() {
  const words = [
    "Transformasi Digital Bisnis Anda",
    "Arsitektur Web Modern & Cepat",
    "Aplikasi Mobile iOS & Android",
    "Jastip Laptop 50+ Titik QC",
    "Service HP Android Bergaransi"
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((v) => !v), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    const fullText = words[currentWordIndex];
    let timeout;

    if (!isDeleting && currentText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const speed = isDeleting ? 30 : 65;
      timeout = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <span className="inline-flex items-center text-[#013494] dark:text-blue-400 font-black min-h-[1.25em]">
      <span>{currentText || "\u00A0"}</span>
      <span
        className={`inline-block w-[3px] h-[0.9em] ml-1.5 bg-[#013494] dark:bg-blue-400 rounded-sm ${
          blink ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}

export default function Home() {
  const { splashFinished } = useTheme();
  const rocketRef = useRef(null);
  const rocketGroupRef = useRef(null);
  const shadowRef = useRef(null);
  const ringBackRef = useRef(null);
  const ringFrontRef = useRef(null);
  const ring2BackRef = useRef(null);
  const ring2FrontRef = useRef(null);
  const glareRef = useRef(null);
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);

  useEffect(() => {
    let animationFrameId;
    let t = 0;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      const container = document.getElementById("hero-container");
      if (!container) return;
      const rect = container.getBoundingClientRect();
      mouse.targetX = (e.clientX - rect.left) / rect.width - 0.5;
      mouse.targetY = (e.clientY - rect.top) / rect.height - 0.5;
    };

    const handleMouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    const heroContainer = document.getElementById("hero-container");
    if (heroContainer) {
      heroContainer.addEventListener("mousemove", handleMouseMove);
      heroContainer.addEventListener("mouseleave", handleMouseLeave);
    }

    const animate = () => {
      t++;
      // Smooth interpolation for mouse tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 3D floating and aerodynamic physics
      const floatY = Math.sin(t * 0.035) * 12;
      const floatX = Math.cos(t * 0.02) * 6;
      const floatZ = 45 + Math.sin(t * 0.025) * 16;
      const floatRotateZ = Math.sin(t * 0.03) * 2;

      // Procedural gyroscopic wave for automatic 3D hovering & tilting on mobile/touch screens
      const autoTiltX = Math.sin(t * 0.02) * 5;
      const autoTiltY = Math.cos(t * 0.025) * 6;

      // 3D tilts based on mouse position + auto tilt
      const tiltX = (mouse.y * -22) + autoTiltX;
      const tiltY = (mouse.x * 24) + autoTiltY;

      // Apply 3D matrix transform to main rocket group
      if (rocketGroupRef.current) {
        rocketGroupRef.current.style.transform = `
          translate3d(${floatX}px, ${floatY}px, ${floatZ}px)
          rotateX(${tiltX}deg)
          rotateY(${tiltY}deg)
          rotateZ(${floatRotateZ}deg)
        `;
      }

      // Ground plane depth shadow (scales and shifts inversely to simulate height)
      if (shadowRef.current) {
        const shadowX = mouse.x * 35;
        const shadowY = 145 + floatY * 0.35;
        const shadowScale = 1 - (floatY + 12) * 0.012;
        const shadowOpacity = Math.max(0.12, 0.32 - (floatY + 12) * 0.006);
        shadowRef.current.style.transform = `
          translate3d(${shadowX}px, ${shadowY}px, -120px)
          rotateX(78deg)
          scale(${shadowScale})
        `;
        shadowRef.current.style.opacity = shadowOpacity;
      }

      // 3D Outer Holographic Ring 1 (Wrapping around rocket)
      const ringRotate = t * 0.55;
      if (ringBackRef.current) ringBackRef.current.style.transform = `rotateZ(${ringRotate}deg)`;
      if (ringFrontRef.current) ringFrontRef.current.style.transform = `rotateZ(${ringRotate}deg)`;

      // 3D Inner Radar Ring 2 (Counter-rotating & wrapping around rocket)
      const ring2Rotate = -t * 0.75;
      if (ring2BackRef.current) ring2BackRef.current.style.transform = `rotateZ(${ring2Rotate}deg)`;
      if (ring2FrontRef.current) ring2FrontRef.current.style.transform = `rotateZ(${ring2Rotate}deg)`;

      // Dynamic Specular Ray-Traced Light Glare
      if (glareRef.current) {
        const gx = (mouse.x + 0.5) * 100;
        const gy = (mouse.y + 0.5) * 100;
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0) 65%)`;
      }

      // 3D Parallax Telemetry Badges
      if (badge1Ref.current) {
        badge1Ref.current.style.transform = `translate3d(${mouse.x * -35}px, ${mouse.y * -35}px, 85px)`;
      }
      if (badge2Ref.current) {
        badge2Ref.current.style.transform = `translate3d(${mouse.x * -26}px, ${mouse.y * -26}px, 65px)`;
      }
      if (badge3Ref.current) {
        badge3Ref.current.style.transform = `translate3d(${mouse.x * -16}px, ${mouse.y * -16}px, 45px)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (heroContainer) {
        heroContainer.removeEventListener("mousemove", handleMouseMove);
        heroContainer.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  const tools = [
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
    { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" },
    { name: "Apple", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }
  ];

  // 5 Core Services (First 3 on row 1, remaining 2 centered on row 2)
  const topServices = [
    {
      title: "Web Development",
      category: "ARSITEKTUR KODE",
      desc: "Pembuatan website kustom berkecepatan tinggi: Landing Page, Company Profile, Web Apps Dashboard, hingga E-Commerce modern.",
      href: "/jasa/web",
      icon: Globe,
      tag: "Next.js & Supabase"
    },
    {
      title: "Mobile App Development",
      category: "IOS & ANDROID",
      desc: "Pengembangan aplikasi native modern dengan React Native & Flutter. Responsif, gesture mulus 60fps, siap upload ke store.",
      href: "/jasa/mobile",
      icon: Smartphone,
      tag: "Cross-Platform",
      isNew: true
    },
    {
      title: "UI/UX & Product Design",
      category: "DESAIN INTERAKTIF",
      desc: "Desain antarmuka produk digital berstandar global di Figma dengan arsitektur interaksi berbasis psikologi pengguna.",
      href: "/jasa/uiux",
      icon: Palette,
      tag: "Figma Prototype"
    }
  ];

  const bottomServices = [
    {
      title: "Jastip Pembelian Laptop",
      category: "QC HARDWARE 50+ TITIK",
      desc: "Jasa titip pembelian laptop baru & bekas bergaransi. Pengujian menyeluruh layar, baterai, thermal, dan negosiasi harga termurah.",
      href: "/jasa/laptop",
      icon: Laptop,
      tag: "Bebas Zonk",
      isNew: true
    },
    {
      title: "Service HP Android",
      category: "REPARASI SPESIFIK",
      desc: "Perbaikan profesional khusus ganti LCD Original/OLED, ganti baterai health 100%, dan ganti modul kamera depan/belakang bergaransi.",
      href: "/jasa/service-hp",
      icon: Wrench,
      tag: "LCD, Baterai, Kamera",
      isNew: true
    }
  ];

  const featuredProjects = [
    {
      title: "Innovate OS",
      tag: "Flagship Innovation",
      desc: "Platform kecerdasan lingkungan & disaster simulation untuk edukasi karbon nasional.",
      image: "/project/innovateos.png",
      link: "https://innovate-os.vercel.app/",
      category: "Inovasi"
    },
    {
      title: "TaniTrade",
      tag: "Agriculture Marketplace",
      desc: "Ekosistem rantai pasok modern penghubung petani lokal dengan pasar komoditas.",
      image: "/project/tanitrade.png",
      link: "https://tanitrade.netlify.app/",
      category: "Inovasi"
    },
    {
      title: "Green Guard",
      tag: "Sustainability System",
      desc: "Sistem monitoring digital konservasi lingkungan dan proteksi keanekaragaman hayati.",
      image: "/project/greenguard.png",
      link: "https://green-guard-one.vercel.app/",
      category: "Inovasi"
    },
    {
      title: "Aurora Travel Agency",
      tag: "Template Siap Pakai",
      desc: "Website biro travel premium dengan katalog paket wisata dan booking otomatis.",
      image: "/project/auroratravel.png",
      link: "https://skypathtravel.netlify.app/",
      category: "Template Dijual"
    }
  ];

  const stats = [
    { value: "50+", label: "Proyek Selesai" },
    { value: "99.8%", label: "Kepuasan Klien" },
    { value: "100%", label: "Bergaransi Resmi" },
    { value: "5 Pilar", label: "Layanan Solusi Digital" }
  ];

  return (
    <main className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen overflow-x-hidden font-sans transition-colors duration-300">
      {/* 1. HERO SECTION - Modern 2026 Light Theme with High-End 3D Interactive Rocket */}
      <section
        id="hero-container"
        className="relative flex flex-col justify-center items-center min-h-[85vh] sm:min-h-[92vh] pt-6 sm:pt-12 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300"
      >
        {/* Subtle Tech Grids & Ambient Lights for Light Theme */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] dark:bg-[radial-gradient(#334155_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-70 dark:opacity-30 pointer-events-none -z-0" />
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[550px] h-[550px] bg-[#013494]/10 dark:bg-[#013494]/20 rounded-full blur-[140px] pointer-events-none -z-0" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 w-[500px] h-[500px] bg-[#013494]/6 dark:bg-[#013494]/12 rounded-full blur-[140px] pointer-events-none -z-0" />

        <div className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 z-10">
          {/* Left Column: Headlines & Actions (Coordinated Entrance after Splash Screen) */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={splashFinished ? { opacity: 1, x: 0 } : { opacity: 0, x: -35 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 flex flex-col items-start text-left"
          >
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-[#013494]/20 dark:border-[#013494]/30 text-slate-700 dark:text-slate-300 text-xs font-bold tracking-wide mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#013494]/60 dark:bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#013494] dark:bg-blue-400"></span>
              </span>
              <span>Software House & Digital Transformation Partner</span>
            </div>

            {/* Headline with Live Typewriter */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.12] mb-5">
              Software House Indonesia <br />
              <span className="text-slate-500 dark:text-slate-400 font-bold">untuk </span>
              <TypewriterServices />
            </h1>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed mb-8">
              Aether Nusantara membantu perusahaan, UMKM, instansi pemerintah, dan startup membangun website, aplikasi mobile, desain UI/UX, jastip laptop teruji QC, dan servis gadget yang scalable, aman, dan siap berkembang.
            </p>

            {/* Dual Action Buttons */}
            <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:items-center sm:w-auto">
              {/* Button 1: Dark Pill */}
              <Link
                href="/portfolio"
                className="px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 sm:gap-2 transition-all active:scale-95 shadow-md"
              >
                <Briefcase className="w-4 h-4 text-slate-300 dark:text-slate-700" />
                <span>Lihat Portfolio</span>
              </Link>

              {/* Button 2: Primary #013494 Pill with Circular Arrow */}
              <a
                href="https://wa.me/62895428183064"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 pl-4 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full bg-[#013494] hover:bg-[#002266] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#013494]/30 transition-all active:scale-95 group"
              >
                <span>Hubungi</span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#013494] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </a>
            </div>

            {/* Micro Trust Indicators */}
            <div className="mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-slate-200 dark:border-slate-800 w-full flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#013494] dark:text-blue-400" />
                <span>Konsultasi & Garansi Resmi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#013494] dark:text-blue-400" />
                <span>Inspeksi QC 50+ Titik Hardware</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-End 3D Interactive Rocket Stage (Dynamic Entrance after Splash Screen) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84, rotate: -4 }}
            animate={splashFinished ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.84, rotate: -4 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[300px] sm:min-h-[440px] lg:min-h-[580px] perspective-1200 my-2 sm:my-0"
          >
            {/* Particle Canvas */}
            <SmokeEffect rocketRef={rocketRef} />
            
            {/* Ambient Radial Soft Glow using Primary #013494 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[480px] aspect-square rounded-full bg-[#013494]/15 dark:bg-[#013494]/20 blur-[110px] -z-10 animate-pulse pointer-events-none" />

            {/* Ground Plane Depth Shadow */}
            <div
              ref={shadowRef}
              className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-48 sm:w-80 h-10 sm:h-14 bg-slate-900/25 dark:bg-black/65 rounded-full blur-2xl pointer-events-none"
              style={{ transformStyle: "preserve-3d" }}
            />

            {/* Floating 3D Telemetry Chips with True Parallax & Staggered Reveal */}
            <motion.div
              ref={badge1Ref}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={splashFinished ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className="absolute top-1 left-0 sm:top-6 sm:left-6 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-[#013494]/20 dark:border-slate-800 backdrop-blur-md shadow-xl flex items-center gap-2 text-[10px] sm:text-xs font-bold text-slate-800 dark:text-white z-30 transition-transform duration-75 pointer-events-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#013494] dark:bg-blue-400 animate-ping" />
              <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#013494] dark:text-blue-400" />
              <span>Next.js 16 & Mobile Apps</span>
            </motion.div>

            <motion.div
              ref={badge2Ref}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={splashFinished ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
              className="absolute bottom-1 right-0 sm:bottom-6 sm:right-6 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-xl flex items-center gap-2 text-[10px] sm:text-xs font-bold text-slate-800 dark:text-white z-30 transition-transform duration-75 pointer-events-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#013494] dark:text-blue-400" />
              <span>LCD, Baterai & Kamera HP</span>
            </motion.div>

            <motion.div
              ref={badge3Ref}
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={splashFinished ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 20, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
              className="absolute top-12 right-2 sm:right-8 px-3.5 py-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-[#013494]/20 dark:border-slate-800 backdrop-blur-md shadow-xl hidden sm:flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-white z-30 transition-transform duration-75 pointer-events-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Zap className="w-3.5 h-3.5 text-[#013494] dark:text-blue-400" />
              <span>60 FPS Dynamic Engine</span>
            </motion.div>

            {/* Main 3D Rocket Vessel Group (With Rings Truly Wrapping Around It) */}
            <div
              ref={rocketGroupRef}
              className="relative w-full max-w-[260px] sm:max-w-[380px] lg:max-w-[480px] aspect-square flex items-center justify-center select-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 1. BACK ARC OF 3D ORBITAL GYROSCOPE (Behind the Rocket Fuselage) */}
              <div
                className="absolute pointer-events-none"
                style={{
                  width: "min(480px, 90vw)",
                  height: "min(480px, 90vw)",
                  transform: "translate3d(0, 0, -28px) rotateX(68deg) rotateY(-18deg)",
                  transformStyle: "preserve-3d",
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)",
                  zIndex: 4
                }}
              >
                <div
                  ref={ringBackRef}
                  className="w-full h-full rounded-full border-2 border-dashed border-[#013494]/50 dark:border-blue-400/40"
                  style={{ transformStyle: "preserve-3d" }}
                />
              </div>

              {/* 2. BACK ARC OF INNER RADAR RING (Behind the Rocket Fuselage) */}
              <div
                className="absolute pointer-events-none"
                style={{
                  width: "min(360px, 72vw)",
                  height: "min(360px, 72vw)",
                  transform: "translate3d(0, 0, -16px) rotateX(75deg) rotateY(18deg)",
                  transformStyle: "preserve-3d",
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)",
                  zIndex: 5
                }}
              >
                <div
                  ref={ring2BackRef}
                  className="w-full h-full rounded-full border border-cyan-400/35 dark:border-cyan-400/25"
                  style={{ transformStyle: "preserve-3d" }}
                />
              </div>

              {/* 3. THE 3D ROCKET VESSEL (Z: 0, Middle Layer) */}
              <div
                className="relative w-full h-full flex items-center justify-center pointer-events-none"
                style={{ zIndex: 10, transformStyle: "preserve-3d" }}
              >
                <img
                  ref={rocketRef}
                  src="/roket.png"
                  alt="Aether Tech 3D Rocket"
                  className="w-full h-full object-contain select-none transition-transform duration-75 ease-out"
                  style={{
                    transformStyle: "preserve-3d",
                    filter: "drop-shadow(0 20px 30px rgba(1,52,148,0.28)) drop-shadow(0 35px 50px rgba(15,23,42,0.22))"
                  }}
                />

                {/* Overlaid Dynamic Ray-Traced Specular Sheen */}
                <div
                  ref={glareRef}
                  className="absolute inset-0 z-20 pointer-events-none rounded-3xl mix-blend-overlay transition-opacity duration-150"
                  style={{ transformStyle: "preserve-3d" }}
                />

                {/* Dynamic Volumetric Plasma Thruster Flare */}
                <div
                  className="absolute pointer-events-none"
                  style={{
                    left: "34%",
                    top: "72%",
                    transform: "translate(-50%, -50%) rotate(42deg)",
                    transformStyle: "preserve-3d",
                    zIndex: 1
                  }}
                >
                  <div className="w-16 h-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/35 blur-xl animate-pulse" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-20 rounded-full bg-gradient-to-t from-transparent via-cyan-400 to-white blur-[2px] animate-flame" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white blur-[1px] shadow-[0_0_12px_#38bdf8]" />
                </div>
              </div>

              {/* 4. FRONT ARC OF INNER RADAR RING (Z: 16px, In Front of Rocket - Wraps Over!) */}
              <div
                className="absolute pointer-events-none"
                style={{
                  width: "min(360px, 72vw)",
                  height: "min(360px, 72vw)",
                  transform: "translate3d(0, 0, 16px) rotateX(75deg) rotateY(18deg)",
                  transformStyle: "preserve-3d",
                  clipPath: "polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)",
                  zIndex: 14
                }}
              >
                <div
                  ref={ring2FrontRef}
                  className="w-full h-full rounded-full border border-cyan-400/50 dark:border-cyan-400/40"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                </div>
              </div>

              {/* 5. FRONT ARC OF 3D ORBITAL GYROSCOPE (Z: 28px, In Front of Rocket - Wraps Over!) */}
              <div
                className="absolute pointer-events-none"
                style={{
                  width: "min(480px, 90vw)",
                  height: "min(480px, 90vw)",
                  transform: "translate3d(0, 0, 28px) rotateX(68deg) rotateY(-18deg)",
                  transformStyle: "preserve-3d",
                  clipPath: "polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)",
                  zIndex: 16
                }}
              >
                <div
                  ref={ringFrontRef}
                  className="w-full h-full rounded-full border-2 border-dashed border-[#013494]/80 dark:border-blue-400/70 shadow-[0_0_15px_rgba(1,52,148,0.5)]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Orbiting Satellite Glow Bead on Front Arc crossing over the rocket */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_14px_#22d3ee]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator chevron */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-500 animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* 2. STATS BAR (Scroll Animated with Primary Blue Accents) */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 py-10 px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex flex-col items-center group"
            >
              <span className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white group-hover:text-[#013494] dark:group-hover:text-blue-400 transition-colors">
                {item.value}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold mt-2">
                {item.label}
              </span>
              <div className="w-8 h-1 bg-[#013494]/20 group-hover:bg-[#013494] dark:group-hover:bg-blue-400 rounded-full mt-2 transition-colors" />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 3. TECH STACK MARQUEE */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-12 border-b border-slate-200 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-950 overflow-hidden relative"
      >
        <div className="max-w-7xl mx-auto px-6 mb-5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#013494] dark:text-blue-400">
            Teknologi & Standar Industri yang Kami Gunakan
          </p>
        </div>

        <div className="relative py-2">
          <div className="absolute inset-y-0 left-0 w-24 z-20 pointer-events-none bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 z-20 pointer-events-none bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent" />

          <div className="flex gap-4 animate-marquee-slow items-center">
            {[...tools, ...tools].map((item, idx) => (
              <div
                key={idx}
                className="shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold shadow-2xs hover:border-[#013494]/50 transition-colors"
              >
                <img src={item.icon} alt={item.name} className="w-5 h-5 object-contain" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. 5 SERVICES GRID: 3 SEJAJAR DI ATAS + 2 DI TENGAH (Scroll Animated) */}
      <section id="services" className="py-14 sm:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 sm:mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#013494]/10 border border-[#013494]/20 text-[#013494] dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              5 Pilar Layanan Utama
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
              Katalog Solusi <br />
              <span className="text-[#013494] dark:text-blue-400">AETHER NUSANTARA</span>
            </h2>
          </div>
          <Link
            href="/jasa"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#013494] dark:text-blue-400 hover:underline transition-colors"
          >
            <span>Buka Semua Halaman Layanan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Row 1: 3 Cards Sejajar with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between border transition-all duration-300 shadow-sm hover:shadow-xl ${
                  svc.isNew
                    ? "bg-white dark:bg-slate-900/90 border-[#013494]/40 hover:border-[#013494]"
                    : "bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-[#013494]/40 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-[#013494]/10 dark:bg-[#013494]/25 text-[#013494] dark:text-blue-400 border border-[#013494]/20 dark:border-[#013494]/30 shadow-2xs">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      svc.isNew
                        ? "bg-[#013494] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}>
                      {svc.tag}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-[#013494] dark:text-blue-400 uppercase tracking-widest block mb-1">
                    {svc.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2 sm:mb-3 hover:text-[#013494] dark:hover:text-blue-400 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <div className="pt-5 sm:pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Lihat Paket & Detail
                  </span>
                  <Link
                    href={svc.href}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#013494] hover:bg-[#012873] text-white flex items-center justify-center shadow-md shadow-[#013494]/25 hover:scale-105 active:scale-95 transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Row 2: 2 Cards DI TENGAH (Centered with Staggered Scroll Animation) */}
        <div className="flex flex-col md:flex-row justify-center gap-6 mt-6">
          {bottomServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.45 + idx * 0.15 }}
                whileHover={{ y: -6 }}
                className={`w-full md:w-[calc((100%-3rem)/3)] rounded-3xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between border transition-all duration-300 shadow-sm hover:shadow-xl ${
                  svc.isNew
                    ? "bg-white dark:bg-slate-900/90 border-[#013494]/40 hover:border-[#013494]"
                    : "bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-[#013494]/40 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-[#013494]/10 dark:bg-[#013494]/25 text-[#013494] dark:text-blue-400 border border-[#013494]/20 dark:border-[#013494]/30 shadow-2xs">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#013494] text-white">
                      {svc.tag}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-[#013494] dark:text-blue-400 uppercase tracking-widest block mb-1">
                    {svc.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2 sm:mb-3 hover:text-[#013494] dark:hover:text-blue-400 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <div className="pt-5 sm:pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Lihat Paket & Detail
                  </span>
                  <Link
                    href={svc.href}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#013494] hover:bg-[#012873] text-white flex items-center justify-center shadow-md shadow-[#013494]/25 hover:scale-105 active:scale-95 transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. PORTFOLIO SHOWCASE: ULTRA-MODERN 2026 BENTO & DEVICE SHOWCASE */}
      <section className="py-14 sm:py-24 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 sm:mb-16 gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#013494]/10 border border-[#013494]/20 text-[#013494] dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
                <Star className="w-3.5 h-3.5" />
                Karya Pilihan & Portofolio
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                Karya Pilihan Kami
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
                Arsitektur digital mutakhir yang dirancang dengan kecepatan tinggi, antarmuka modern, dan skalabilitas bisnis jangka panjang.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#013494] dark:text-blue-400 hover:underline transition-colors"
            >
              <span>Kunjungi Galeri Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* 1. FLAGSHIP BENTO HERO CARD (Innovate OS) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-[#013494]/40 shadow-xl overflow-hidden transition-all duration-300 mb-8 group"
          >
            {/* macOS Browser Mockup Top Chrome */}
            <div className="px-4 sm:px-6 py-2.5 sm:py-3.5 bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 sm:gap-4">
              {/* Traffic Light Dots */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f]" />
              </div>

              {/* URL Pill Bar */}
              <div className="px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1.5 sm:gap-2 max-w-[170px] sm:max-w-xs truncate shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#013494] dark:bg-blue-400 shrink-0" />
                <span className="truncate">https://innovate-os.vercel.app/</span>
              </div>

              {/* Status Badge */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#013494]/10 text-[#013494] dark:text-blue-400 text-[10px] font-bold tracking-wider uppercase border border-[#013494]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#013494] dark:bg-blue-400 animate-ping" />
                <span>Live Production</span>
              </div>
            </div>

            {/* Flagship Body: Asymmetric Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-8 lg:p-10 items-center">
              {/* Left Column: Image Preview with Zoom */}
              <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-md relative group/img aspect-[16/10]">
                <img
                  src={featuredProjects[0].image}
                  alt={featuredProjects[0].title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-4 sm:p-6">
                  <span className="text-[10px] sm:text-xs text-white font-bold bg-[#013494] px-3 py-1.5 rounded-full shadow-lg">
                    Lihat Pratinjau Langsung
                  </span>
                </div>
              </div>

              {/* Right Column: Details & Tech Telemetry */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4 sm:space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#013494]/10 border border-[#013494]/20 text-[#013494] dark:text-blue-400 text-[10px] font-black uppercase tracking-wider mb-2 sm:mb-3">
                    Flagship Innovation 2026
                  </div>
                  <h3 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-2 sm:mb-3">
                    {featuredProjects[0].title} — Platform Simulasi Karbon Nasional
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {featuredProjects[0].desc} Dirancang dengan arsitektur komputasi awan berkecepatan tinggi untuk kalkulasi emisi karbon dan simulasi dampak bencana alam interaktif.
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {["Next.js 16", "Tailwind CSS 4", "Vercel Edge", "Carbon AI Engine"].map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-[10px] sm:text-[11px] font-bold text-slate-700 dark:text-slate-300 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Realtime Performance Box */}
                <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  <div>
                    <span className="text-base sm:text-lg font-black text-[#013494] dark:text-blue-400 block">99.8%</span>
                    <span className="text-[9px] sm:text-[10px] text-slate-500 font-bold uppercase">Lighthouse</span>
                  </div>
                  <div className="border-x border-slate-200 dark:border-slate-800">
                    <span className="text-base sm:text-lg font-black text-[#013494] dark:text-blue-400 block">&lt; 0.8s</span>
                    <span className="text-[9px] sm:text-[10px] text-slate-500 font-bold uppercase">Speed Index</span>
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white block">100%</span>
                    <span className="text-[9px] sm:text-[10px] text-slate-500 font-bold uppercase">PWA Ready</span>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex items-center gap-3 pt-1 sm:pt-2">
                  <a
                    href={featuredProjects[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl bg-[#013494] hover:bg-[#012873] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#013494]/25 transition-all active:scale-95"
                  >
                    <span>Buka Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/portfolio"
                    className="py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Studi Kasus
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. GRID OF 3 SECONDARY SHOWCASE CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.slice(1).map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-[#013494]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Mini macOS Browser Header */}
                  <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">{item.category}</span>
                  </div>

                  {/* Image with Tag */}
                  <div className="aspect-[16/10] relative overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-950/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-[9px] font-black uppercase text-[#013494] dark:text-blue-400 tracking-wider shadow-sm">
                      {item.tag}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-[#013494] dark:group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-5 sm:p-6 pt-0">
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#013494] dark:text-blue-400 hover:underline"
                    >
                      <span>Buka Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <Link
                      href="/portfolio"
                      className="text-[11px] font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 uppercase tracking-wider"
                    >
                      Detail
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Scroll Animated) */}
      <section className="py-14 sm:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-[#013494] dark:text-blue-400 bg-[#013494]/10 dark:bg-[#013494]/20 px-3.5 py-1.5 rounded-full border border-[#013494]/20 dark:border-[#013494]/30">
            Nilai Keunggulan
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-4 uppercase italic">
            Mengapa Memilih Kami?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Kami memadukan ketepatan logika arsitektur koding dengan estetika visual kelas dunia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              icon: Zap,
              title: "Kecepatan & Presisi",
              desc: "Kami bekerja dengan standar modern tanpa bloated library, menghasilkan performa tinggi, skor SEO optimal, dan waktu tunggu loading yang minim."
            },
            {
              icon: ShieldCheck,
              title: "Transparan & Garansi",
              desc: "Setiap rincian biaya transparan dan terjangkau. Tidak ada biaya tersembunyi, dengan jaminan revisi dan garansi inspeksi hardware."
            },
            {
              icon: Layers,
              title: "Ekosistem Terintegrasi",
              desc: "Satu pintu untuk semua kebutuhan: website, aplikasi mobile, desain UI/UX, jastip laptop terpercaya, hingga servis HP Android."
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-[#013494]/40 dark:hover:border-slate-700 transition-colors"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#013494]/10 dark:bg-[#013494]/25 text-[#013494] dark:text-blue-400 flex items-center justify-center mb-5 sm:mb-6">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 7. HIGH-CONVERTING CTA BANNER (Scroll Animated) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-slate-900 text-white p-6 sm:p-12 lg:p-16 text-center relative overflow-hidden shadow-2xl border border-slate-800"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#013494]/30 border border-[#013494]/40 text-blue-300 text-[10px] font-black uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Mulai Transformasi Digital Anda
          </div>

          <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black text-white uppercase italic tracking-tight mb-4 sm:mb-6">
            SIAP MEMBANGUN <br />
            PROYEK IMPIAN ANDA?
          </h2>

          <p className="text-slate-400 text-xs sm:text-base max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Konsultasikan ide Anda bersama tim AETHER NUSANTARA hari ini. Dapatkan solusi terbaik dan penawaran transparan sesuai skala anggaran Anda.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href="https://wa.me/62895428183064"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#013494] hover:bg-[#002266] text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-[#013494]/35 transition-all active:scale-95"
            >
              <Send className="w-4 h-4 rotate-45" />
              <span>Hubungi</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-black text-xs uppercase tracking-widest transition-all active:scale-95 text-center"
            >
              Isi Formulir Brief
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
