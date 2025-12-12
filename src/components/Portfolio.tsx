"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight, FiInstagram } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "Citizen - Elegant Serisi",
    category: "Ürün Fotoğrafçılığı & Tasarım",
    description: "Zarafet ve sadeliği buluşturan global kampanya için premium ürün çekimi ve sosyal medya kreatif tasarımı.",
    imageSrc: "/images/portfolio/citizen.jpg", 
    altText: "Citizen altın renkli zarif kadın saati",
    link: "https://www.instagram.com/p/DMeOxggKUqW/", // <-- Citizen Linki
  },
  {
    title: "AirPods 4 Lansmanı",
    category: "Dijital Reklam & Strateji",
    description: "Geleceğin ses teknolojisini vurgulayan, yüksek etkileşim odaklı 'Süpersonik' dijital lansman kurgusu.",
    imageSrc: "/images/portfolio/airpods.png",
    altText: "AirPods 4 kulaklık tanıtım görseli",
    link: "https://www.instagram.com/p/DMeOnnRKXl_/?img_index=1", // <-- AirPods Linki
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-black py-24 px-4">
      <div className="mx-auto max-w-6xl">
        
        {/* Başlık Alanı */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-white md:text-5xl"
            >
              Seçilmiş <span className="text-gray-500">İşler</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-2 text-gray-400"
            >
              Markalar için yarattığımız değerlerden küçük bir kesit.
            </motion.p>
          </div>
          
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="hidden md:block"
          >
            <Link 
              href="https://www.instagram.com/gonultasmedya" 
              target="_blank"
              className="flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-500 transition-colors"
            >
              <FiInstagram className="text-xl" />
              Tüm Projeleri Instagram'da Gör →
            </Link>
          </motion.div>
        </div>

        {/* Projeler Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[400px] w-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900"
            >
              {/* KARTI TIKLANABİLİR YAPIYORUZ */}
              <Link href={project.link} target="_blank" className="block h-full w-full">
                
                {/* Resim */}
                <Image
                  src={project.imageSrc}
                  alt={project.altText}
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Siyah Perde */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* İçerik */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10">
                      {project.category}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                      <FiArrowUpRight className="text-xl" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-300 line-clamp-2 md:text-base">
                    {project.description}
                  </p>
                </div>

              </Link>
            </motion.div>
          ))}
        </div>

        {/* Alt Buton */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="https://www.instagram.com/gonultasmedya"
            target="_blank"
            className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:border-transparent hover:shadow-lg"
          >
            <FiInstagram className="text-2xl" />
            <span>Binlerce Takipçili Instagram Sayfamıza Göz Atın</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}