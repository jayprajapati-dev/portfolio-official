import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ScrollProgress from "@/components/navigation/ScrollProgress";
import BackToTop from "@/components/navigation/BackToTop";
import Cursor from "@/components/ui/Cursor";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jayprajapati-dev.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Jay Prajapati | Full-Stack Developer & Aspiring Data Analyst",
    template: "%s | Jay Prajapati",
  },
  description:
    "Portfolio of Jay Prajapati, Full-Stack Developer and IT Engineering student from Gujarat, India. Building SaaS apps, offline-first PWAs, Python data tools, and analytics solutions.",
  keywords: [
    "Jay Prajapati",
    "jayprajapati-dev",
    "Full-Stack Developer",
    "Next.js Developer",
    "Data Analytics",
    "Python",
    "Portfolio",
    "Gujarat",
    "India",
  ],
  authors: [{ name: "Jay Prajapati", url: "https://jayprajapati-dev.vercel.app" }],
  creator: "Jay Prajapati",
  openGraph: {
    title: "Jay Prajapati | Full-Stack Developer & Aspiring Data Analyst",
    description:
      "Portfolio of Jay Prajapati, Full-Stack Developer and IT Engineering student from Gujarat, India. Building SaaS apps, offline-first PWAs, Python data tools, and analytics solutions.",
    url: "https://jayprajapati-dev.vercel.app",
    type: "website",
    siteName: "Jay Prajapati",
    locale: "en_IN",
    images: [
      {
        url: "/jay-prajapati.jpeg",
        width: 649,
        height: 866,
        alt: "Jay Prajapati | Full-Stack Developer & Aspiring Data Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Prajapati | Full-Stack Developer & Aspiring Data Analyst",
    description:
      "Building SaaS apps, offline-first PWAs, Python data tools, and analytics solutions.",
    images: ["/jay-prajapati.jpeg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1EFE8" },
    { media: "(prefers-color-scheme: dark)", color: "#101319" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInit = `(function(){try{var t=localStorage.getItem('jp-theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Jay Prajapati",
      url: "https://jayprajapati-dev.vercel.app",
    },
    {
      "@type": "Person",
      name: "Jay Prajapati",
      url: "https://jayprajapati-dev.vercel.app",
      image: "https://jayprajapati-dev.vercel.app/jay-prajapati.jpeg",
      jobTitle: "Full-Stack Developer & Aspiring Data Analyst",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/jayprajapati-dev",
        "https://www.linkedin.com/in/jayprajapati171120/",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="zVSkTVXZW1_MftJLxTkrSbH6aeCbNZE79QHVI66GXhE" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased`}>
        <div className="grain relative flex min-h-screen flex-col">
          <Cursor />
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
