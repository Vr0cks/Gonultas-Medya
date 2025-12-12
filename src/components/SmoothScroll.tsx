"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // Kaydırma süresi (Ne kadar yumuşak olacağı)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Matematiksel yumuşatma eğrisi
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    // Animasyon döngüsü (Frame update)
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null; // Görünür bir şey render etmez, sadece motoru çalıştırır.
}