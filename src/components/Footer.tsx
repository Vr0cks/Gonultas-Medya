"use client";

import Link from "next/link";
import { FiInstagram, FiMail, FiMapPin, FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-neutral-950 pt-20 pb-10">
      <div className="mx-auto max-w-6xl px-4">
        
        <div className="grid gap-12 md:grid-cols-3 mb-16">
          {/* 1. Kolon: Marka ve Vizyon */}
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
              GÖNÜLTAŞ<span className="text-blue-500">MEDYA</span>
            </Link>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Markanızı dijital dünyada hak ettiği yere taşıyoruz. 
              Modern stratejiler, yaratıcı çözümler ve ölçülebilir başarı.
            </p>
          </div>

          {/* 2. Kolon: Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Hızlı Menü</h3>
            <ul className="space-y-4">
              {['Ana Sayfa', 'Hizmetler', 'Referanslar'].map((item) => (
                <li key={item}>
                  <Link href={`#${item === 'Ana Sayfa' ? 'hero' : item === 'Hizmetler' ? 'services' : 'portfolio'}`} className="text-gray-400 hover:text-blue-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Kolon: İletişim */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">İletişim</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-blue-500 text-xl min-w-[20px]" />
                <span>Yeşilköy Halkalı Caddesi,<br />İstanbul, Turkey 34149</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-blue-500 text-xl" />
                <a href="mailto:info@gonultasmedya.com" className="hover:text-white transition-colors">
                  info@gonultasmedya.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiInstagram className="text-blue-500 text-xl" />
                <a href="https://www.instagram.com/gonultasmedya" target="_blank" className="hover:text-white transition-colors">
                  @gonultasmedya
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt Çizgi ve İmza Alanı */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Gönültaş Medya. Tüm hakları saklıdır.</p>
          
          {/* İMZA KISMI: Vr0cks */}
          <div className="flex items-center gap-1">
            <span>Developed by</span>
            <Link 
              href="https://yigit-canli.vercel.app/en" 
              target="_blank"
              className="font-bold text-white hover:text-blue-500 transition-colors flex items-center gap-1"
            >
              Vr0cks
              <FiArrowUpRight />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}