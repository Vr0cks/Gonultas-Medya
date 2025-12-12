"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      // GÜNCELLEME BURADA YAPILDI:
      // 1. 'z-0' yerine 'z-50' yapıldı (En üste çıktı)
      // 2. 'mix-blend-screen' eklendi (Altındaki yazıları kapatmaması, ışık gibi kaynaşması için)
      className="pointer-events-none fixed left-0 top-0 z-50 h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[100px] mix-blend-screen"
      style={{ x, y }}
    />
  );
}