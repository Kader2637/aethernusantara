"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function SplashScreen({ onComplete }) {
  const { setSplashFinished } = useTheme();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Smooth, cinematic pacing: reaches 100% in ~2.0 - 2.2 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setSplashFinished(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }

        // Smooth gradual ease
        const remaining = 100 - prev;
        const step = Math.max(1, Math.min(3, Math.ceil(remaining / 24)));
        const next = prev + step;

        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setSplashFinished(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return next;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete, setSplashFinished]);

  const handleSkip = () => {
    setIsVisible(false);
    setSplashFinished(true);
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-white dark:bg-slate-950 text-slate-900 dark:text-white p-6 sm:p-10 select-none overflow-hidden transition-colors"
        >
          {/* Subtle Light Theme Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-[#013494]/8 dark:bg-[#013494]/20 blur-[130px] rounded-full pointer-events-none" />

          {/* Top Bar: Minimal Skip Button */}
          <div className="w-full max-w-4xl flex items-center justify-between relative z-10 pt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#013494] animate-ping" />
              <span className="tracking-widest uppercase text-[10px] font-black text-[#013494] dark:text-blue-400">
                Aether Studio
              </span>
            </div>

            <button
              onClick={handleSkip}
              className="px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 font-bold tracking-wider flex items-center gap-1.5 transition-all active:scale-95 shadow-xs"
            >
              <span>Lewati</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#013494] dark:text-blue-400" />
            </button>
          </div>

          {/* Center: Clean Brand Emblem & Title */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto">
            {/* Glowing Logo Card */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-[#013494]/10 flex items-center justify-center p-5 mb-6 group"
            >
              {/* Soft Pulsing Ring */}
              <div className="absolute -inset-2 rounded-[28px] border-2 border-dashed border-[#013494]/25 dark:border-blue-400/25 animate-spin-slow pointer-events-none" />

              <motion.img
                src="/logo.png"
                alt="Aether Nusantara"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full object-contain drop-shadow-sm select-none"
              />
            </motion.div>

            {/* Clean Typography */}
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="space-y-1.5"
            >
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 dark:text-white uppercase font-sans">
                AETHER <span className="text-[#013494] dark:text-blue-400">NUSANTARA</span>
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                Studio Inovasi & Solusi Digital
              </p>
            </motion.div>

            {/* Clean Percentage Display */}
            <div className="mt-8 flex items-baseline justify-center gap-1">
              <span className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                {progress}
              </span>
              <span className="text-lg font-bold text-[#013494] dark:text-blue-400">%</span>
            </div>
          </div>

          {/* Bottom: Minimal Sleek Progress Bar */}
          <div className="w-full max-w-sm relative z-10 mb-6 sm:mb-10 text-center">
            {/* Minimal Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-[#013494] dark:bg-blue-500 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-3">
              Memuat pengalaman digital...
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
