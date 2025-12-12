import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gönültaş Medya | Dijital Pazarlama & Tasarım Ajansı",
  description: "Markaların dijital dönüşümünü sağlayan yaratıcı medya ajansı. Web tasarımı, grafik tasarım ve dijital pazarlama hizmetleri.",
  keywords: "dijital medya, tasarım ajansı, web tasarımı, dijital pazarlama, marka yönetimi",
  authors: [{ name: "Gönültaş Medya" }],
  creator: "Yiğit Çanlı",
  publisher: "Gönültaş Medya",
  
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://gonultas-medya.com",
    siteName: "Gönültaş Medya",
    title: "Gönültaş Medya | Dijital Pazarlama & Tasarım Ajansı",
    description: "Markaların dijital dönüşümünü sağlayan yaratıcı medya ajansı.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gönültaş Medya",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@gonultasmedya",
    creator: "@yigitcanli",
    title: "Gönültaş Medya | Dijital Pazarlama & Tasarım Ajansı",
    description: "Markaların dijital dönüşümünü sağlayan yaratıcı medya ajansı.",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  applicationName: "Gönültaş Medya",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Gönültaş Medya",
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-blue-500 selection:text-white`}>
        <SmoothScroll /> 
        {children}
      </body>
    </html>
  );
}