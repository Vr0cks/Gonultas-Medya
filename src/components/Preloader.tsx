"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    // 1. Sayaç Animasyonu (0'dan 100'e)
    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1; // Hızı artırmak için + değerini değiştir
      });
    }, 20); // Her 20ms'de bir artar

    // 2. Perdenin Kalkma Zamanlaması (2.5 saniye sonra)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          // Çıkış Animasyonu: Perde yukarı kayar (slide up)
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} // Özel "cubic-bezier" ile yumuşak geçiş
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          {/* Ortadaki Sayaç ve Yazı */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} // Perde kalkarken yazı kaybolsun
            className="flex flex-col items-center gap-4"
          >
            <div className="text-8xl font-bold text-white md:text-9xl tracking-tighter">
              {counter}%
            </div>
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
              Gönültaş Medya Yükleniyor
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}