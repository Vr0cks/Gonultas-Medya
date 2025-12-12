"use client";

import { motion } from "framer-motion";
import { FiInstagram, FiVideo, FiTarget, FiTrendingUp } from "react-icons/fi"; // İkonlar

const services = [
  {
    icon: <FiInstagram className="h-8 w-8" />,
    title: "Sosyal Medya Yönetimi",
    description: "Markanızın dijitaldeki sesi oluyoruz. İçerik üretimi, topluluk yönetimi ve etkileşim artırıcı stratejiler.",
    color: "from-purple-500 to-pink-500", // Instagram renkleri
  },
  {
    icon: <FiVideo className="h-8 w-8" />,
    title: "Prodüksiyon & Çekim",
    description: "Profesyonel ekipmanlarla tanıtım filmleri, reels çekimleri ve fotoğrafçılık hizmetleri.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <FiTarget className="h-8 w-8" />,
    title: "Dijital Reklam (Ads)",
    description: "Meta ve Google reklamlarıyla bütçenizi en verimli şekilde kullanıp, nokta atışı hedef kitleye ulaşıyoruz.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: <FiTrendingUp className="h-8 w-8" />,
    title: "Marka Stratejisi",
    description: "Sektörde 9. yılın tecrübesiyle markanızı sıfırdan zirveye taşıyacak yol haritasını çiziyoruz.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-neutral-950 py-24 px-4">
      {/* Arka plan süsü */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="mx-auto max-w-6xl">
        {/* Bölüm Başlığı */}
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white md:text-5xl"
          >
            Neler <span className="text-blue-500">Yapıyoruz?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
          >
            Sıradan çözümler değil, markanıza "mavi tik" prestiji katacak profesyonel hizmetler sunuyoruz.
          </motion.p>
        </div>

        {/* Kartlar Grid Yapısı */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 border border-white/5 hover:border-white/10 transition-colors"
            >
              {/* Hover olunca arkada beliren gradient ışık */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${service.color}`} />

              {/* İkon */}
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* İçerik */}
              <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}