import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ScrollProgress from "@/components/navigation/ScrollProgress";
import BackToTop from "@/components/navigation/BackToTop";
import Cursor from "@/components/ui/Cursor";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jay Prajapati — Portfolio",
  description: "Personal portfolio showcasing my journey as an IT student, web developer, and aspiring Data Analyst. Built with modern UI/UX, featuring my latest projects and AI-assisted workflows.",
  verification: {
    google: "zVSkTVXZW1_MftJLxTkrSbH6aeCbNZE79QHVI66GXhE",
  },
};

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
  title: {
    default: "Jay Prajapati — Technology Enthusiast & Aspiring Data Analyst",
    template: "%s · Jay Prajapati",
  },
  description:
    "Jay Prajapati — IT student and React.js developer transitioning into Data Analytics. Building with technology, exploring data and creating intelligent digital solutions.",
  keywords: ["Jay Prajapati", "Data Analytics", "React.js", "IT Student", "Portfolio", "Gujarat"],
  authors: [{ name: "Jay Prajapati" }],
  creator: "Jay Prajapati",
  // NOTE: canonical/OG URL intentionally omitted until the final production domain is confirmed.
  openGraph: {
    title: "Jay Prajapati — Technology Enthusiast & Aspiring Data Analyst",
    description:
      "IT student and React.js developer transitioning into Data Analytics. Building with technology, exploring data and creating intelligent digital solutions.",
    type: "website",
    siteName: "Jay Prajapati Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Jay Prajapati — Portfolio",
    description:
      "Building with technology, exploring data and creating intelligent digital solutions.",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="zVSkTVXZW1_MftJLxTkrSbH6aeCbNZE79QHVI66GXhE" />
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
