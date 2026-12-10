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
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#f7faff] dark:bg-[#050c1b] text-slate-900 dark:text-white p-5 sm:p-8 select-none overflow-hidden transition-colors"
        >
          <div className="absolute inset-0 bg-[radial-gradient(#cbdcf5_1px,transparent_1px)] dark:bg-[radial-gradient(#203354_1px,transparent_1px)] [background-size:28px_28px] opacity-45 pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[760px] h-[520px] bg-blue-500/10 dark:bg-blue-500/15 blur-[130px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[-18rem] right-[-12rem] w-[34rem] h-[34rem] bg-cyan-400/10 dark:bg-cyan-400/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="w-full max-w-6xl flex items-center justify-between relative z-10 pt-2">
            <img
              src="/logo.png"
              alt="Aether Nusantara"
              className="h-10 sm:h-12 w-auto object-contain dark:brightness-0 dark:invert"
            />
            <button
              onClick={handleSkip}
              className="px-4 py-2 rounded-full bg-white/80 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200 font-bold tracking-wide flex items-center gap-1.5 transition-all active:scale-95 shadow-sm backdrop-blur"
            >
              <span>Lewati</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-300" />
            </button>
          </div>

          <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 items-center gap-2 md:gap-10 my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex justify-center order-2 md:order-1"
            >
              <div className="absolute inset-[15%] rounded-full bg-blue-400/15 dark:bg-blue-400/15 blur-3xl" />
              <motion.img
                src="/roket.png"
                alt="Ilustrasi roket Aether Nusantara"
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[min(72vw,330px)] md:w-[min(42vw,440px)] drop-shadow-[0_24px_50px_rgba(29,78,216,0.2)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="order-1 md:order-2 text-center md:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 dark:border-blue-300/15 bg-white/70 dark:bg-white/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-700 dark:text-cyan-300 shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Creative Tech Studio
              </div>
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight text-slate-950 dark:text-white">
                Ide besar.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 dark:from-blue-300 dark:via-cyan-300 dark:to-sky-200">
                  Dampak nyata.
                </span>
              </h1>
              <p className="mx-auto md:mx-0 mt-4 max-w-md text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Membangun pengalaman digital dan solusi teknologi untuk masa depan yang lebih baik.
              </p>

              <div className="mt-7 max-w-sm mx-auto md:mx-0">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                    Menyiapkan pengalaman Anda
                  </span>
                  <span className="tabular-nums text-blue-700 dark:text-cyan-300">{progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <p className="relative z-10 text-[10px] font-semibold tracking-wide text-slate-400 dark:text-slate-500">
            AETHER NUSANTARA <span className="mx-1.5">•</span> MALANG, INDONESIA
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
