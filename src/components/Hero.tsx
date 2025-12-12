"use client";

import { motion } from "framer-motion";
import { MdVerified } from "react-icons/md"; // Mavi tik ikonu
import Link from "next/link";

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4">
      
      {/* Arka Plan Efekti (Spotlight) */}
      <div className="absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 max-w-4xl text-center">
        
        {/* Başlık ve Mavi Tik */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center justify-center gap-2"
        >
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-blue-400 backdrop-blur-sm border border-white/10">
            ✨ Dijital Medya Ajansı
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          Gönültaş
          <span className="relative inline-block mx-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
             Medya
            {/* Mavi Tik İkonu */}
            <MdVerified className="absolute -top-2 -right-8 h-8 w-8 text-blue-500" /> 
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 md:text-xl"
        >
          Markanızı sadece göstermiyoruz, onu bir <span className="text-white font-semibold">efsaneye</span> dönüştürüyoruz. 
          Instagram onaylı güvenilirlik, modern teknolojiyle buluşuyor.
        </motion.p>

        {/* Butonlar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="#contact"
            className="rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
          >
            Hemen Teklif Al
          </Link>
          <Link
            href="#portfolio"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3 text-base font-semibold text-white transition-all hover:bg-white/10"
          >
            İşlerimizi Gör
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}