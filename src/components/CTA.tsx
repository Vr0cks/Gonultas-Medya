 "use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-black py-32 text-center">
      {/* Arka Plan Patlaması */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px]" />
      
      <div className="relative z-10 mx-auto max-w-4xl px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold tracking-tight text-white md:text-7xl"
        >
          Sıradaki Başarı Hikayesi <br />
          <span className="text-blue-500">Sizin Olsun.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-400"
        >
          Beklemek zaman kaybıdır. Gelin, markanızı bugün hak ettiği yere taşıyalım.
          Bir kahve içelim, stratejiyi konuşalım.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10"
        >
          <Link
            href="https://wa.me/905555555555" // Buraya gerçek numara gelecek
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-10 py-5 text-lg font-bold text-black transition-all hover:scale-105 hover:bg-blue-500 hover:text-white"
          >
            <span className="relative z-10">Projemi Başlat</span>
            {/* Buton içi animasyon */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-blue-600 to-purple-600 transition-transform duration-500 group-hover:translate-x-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}