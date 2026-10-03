import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://debajyotidas.dev"),
  title: "Debajyoti Das — CSE Student | Full-Stack Developer | AI Enthusiast",
  description:
    "Personal portfolio of Debajyoti Das, Computer Science Engineering student specializing in Full-Stack Web Development, Generative AI, Computer Vision, and Geospatial Systems.",
  keywords: [
    "Debajyoti Das",
    "Full-Stack Developer",
    "CSE Student",
    "Generative AI",
    "Computer Vision",
    "Geospatial",
    "React",
    "Next.js",
    "FastAPI",
    "Portfolio",
  ],
  authors: [{ name: "Debajyoti Das" }],
  creator: "Debajyoti Das",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://debajyotidas.dev",
    title: "Debajyoti Das — Full-Stack Developer & AI Enthusiast",
    description:
      "I build real-world digital solutions using modern web technologies, artificial intelligence, and problem-solving.",
    siteName: "Debajyoti Das Portfolio",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Debajyoti Das — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Debajyoti Das — Full-Stack Developer & AI Enthusiast",
    description:
      "I build real-world digital solutions using modern web technologies, artificial intelligence, and problem-solving.",
    creator: "@debajyoti_dev",
    images: ["/images/hero-portrait.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${caveat.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#fafafc] text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
