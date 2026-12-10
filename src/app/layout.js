import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

export const metadata = {
  metadataBase: new URL('https://aethernusantara.web.id'),
  title: {
    default: "AETHER NUSANTARA | Beyond Code, Beyond Creation",
    template: "%s | AETHER NUSANTARA"
  },
  description: "Creative Tech Studio & Digital Innovation Agency di Indonesia. Menghadirkan solusi Web Development, Mobile App iOS & Android, UI/UX Design, Jastip Pembelian Laptop 50+ Titik QC, dan Service HP Android bergaransi.",
  alternates: { canonical: "/" },
  keywords: [
    "Aether Nusantara",
    "Jasa Website Malang",
    "Jasa Aplikasi Mobile iOS Android",
    "Jastip Laptop Malang",
    "Jastip Laptop Coding Desain",
    "Service HP Android Malang",
    "Ganti LCD HP Malang",
    "Ganti Baterai HP Malang",
    "Web Development Indonesia",
    "UI/UX Design Studio"
  ],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "AETHER NUSANTARA | Beyond Code, Beyond Creation",
    description: "Ekosistem Inovasi Digital. Solusi Web Dev, Mobile App, UI/UX Design, Jastip Laptop 50+ Titik QC, dan Service HP Android.",
    url: "https://aethernusantara.web.id/",
    siteName: "AETHER NUSANTARA",
    images: [{ url: "/banners/home.png", width: 1200, height: 630, alt: "Aether Nusantara - Beyond Code, Beyond Creation" }],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AETHER NUSANTARA | Beyond Code, Beyond Creation",
    description: "Ekosistem Inovasi Digital. Solusi Web Dev, Mobile App, UI/UX Design, Jastip Laptop 50+ Titik QC, dan Service HP Android.",
    images: ["/banners/home.png"],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Aether Nusantara",
    "url": "https://aethernusantara.web.id",
    "email": "aethernusantara@gmail.com",
    "telephone": "+62895428183064",
    "description": "Ekosistem Inovasi Digital & Creative Tech Studio di Indonesia. Spesialis Web Development, Mobile App Development, UI/UX Design, Jastip Laptop QC, dan Service HP Android.",
    "founder": [
      {
        "@type": "Person",
        "name": "Abdul Kader",
        "jobTitle": "Fullstack Dev & Arsitek Utama"
      },
      {
        "@type": "Person",
        "name": "Ezequiel A.",
        "jobTitle": "Mobile App & Frontend Developer"
      },
      {
        "@type": "Person",
        "name": "Rio Andhika",
        "jobTitle": "UI/UX & Product Designer"
      },
      {
        "@type": "Person",
        "name": "Viktorinus D.",
        "jobTitle": "Hardware & QC Specialist"
      }
    ],
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Web Development",
          "description": "Landing Page, Web Portfolio, Company Profile, Web Katalog, E-Commerce, Dashboard Web App Next.js"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile App Development",
          "description": "Aplikasi Native iOS & Android, Cross-platform React Native & Flutter, API Sync"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "UI/UX Design",
          "description": "Mobile App UI, Web Dashboard UI, Clickable Figma Prototype & Design System"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Jastip Pembelian Laptop & QC Inspection",
          "description": "Jasa Titip Pembelian, Pengecekan 50+ Titik QC, Hunting Laptop Coding, Desain, & Gaming"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Service HP Android Bergaransi",
          "description": "Ganti LCD Original/OLED, Ganti Baterai Health 100%, Ganti Modul Kamera, Port Cas & Mesin"
        }
      }
    ]
  };

  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-300">
        <ThemeProvider>
          <SplashScreen />
          <Navbar />
          <div className="flex-1 w-full">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
