import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  title: "Averit.ai — AI Consultancy | Transform Your Business with AI",
  description:
    "Averit.ai is a premier AI consultancy helping enterprises leverage artificial intelligence to drive growth, optimize operations, and unlock unprecedented competitive advantages.",
  keywords:
    "AI Consultancy, Artificial Intelligence, Machine Learning, NLP, Computer Vision, Data Engineering, AI Strategy, MLOps",
  authors: [{ name: "Averit.ai" }],
  openGraph: {
    title: "Averit.ai — AI Consultancy",
    description:
      "Transform your business with cutting-edge AI solutions. Strategy, development, and deployment.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-gold/30 selection:text-navy">
        {/* Performant Noise Grain Overlay */}
        <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.035] mix-blend-overlay" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        
        <SmoothScroll>
          <Header />
          <main className="relative">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
