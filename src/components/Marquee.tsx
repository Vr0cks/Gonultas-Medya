"use client";

import { motion } from "framer-motion";

const MarqueeItem = ({ text }: { text: string }) => (
  <div className="flex items-center gap-8 px-4">
    <span className="text-4xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white/20 stroke-text md:text-6xl">
      {text}
    </span>
    <span className="h-2 w-2 rounded-full bg-blue-500"></span>
  </div>
);

export default function Marquee() {
  return (
    <div className="relative flex w-full overflow-hidden border-y border-white/5 bg-black/50 py-6 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-black to-transparent"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-black to-transparent"></div>
      
      <motion.div
        className="flex min-w-full shrink-0"
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex shrink-0">
            <MarqueeItem text="Strateji" />
            <MarqueeItem text="Tasarım" />
            <MarqueeItem text="Prodüksiyon" />
            <MarqueeItem text="Sosyal Medya" />
            <MarqueeItem text="Yazılım" />
            <MarqueeItem text="SEO" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}