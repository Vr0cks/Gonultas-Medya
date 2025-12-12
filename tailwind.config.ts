import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // BURASI KRİTİK: src içindeki her dosyaya bak dedik
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;