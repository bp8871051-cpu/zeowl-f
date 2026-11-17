import { Geist, Geist_Mono, Caveat, Space_Grotesk, Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ZeowlLoader from "@/components/loader/ZeowlLoader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zeowlinfotech.com"),
  title: {
    default: "Zeowl Infotech | Engineering Digital Experiences",
    template: "%s | Zeowl Infotech",
  },
  description:
    "Zeowl Infotech is a premier software engineering & digital product studio. We specialize in bespoke web platforms, mobile applications, cloud architectures, and AI-driven automation systems.",
  applicationName: "Zeowl Infotech",
  keywords: [
    "Zeowl Infotech",
    "Zeowl",
    "Zeowl Infotech Vadodara",
    "IT Company Vadodara",
    "Software Development Agency",
    "Web Development",
    "Full-Stack Web Apps",
    "Mobile App Development",
    "Next.js Development",
    "React Native",
    "UI/UX Design Studio",
    "Custom Software Solutions",
    "Business Automation",
    "AI & Automation Solutions",
    "Cloud Architecture",
    "Digital Product Studio",
  ],
  authors: [{ name: "Zeowl Infotech", url: "https://zeowlinfotech.com" }],
  creator: "Zeowl Infotech",
  publisher: "Zeowl Infotech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Zeowl Infotech | Engineering Digital Experiences",
    description:
      "We engineer scalable digital products, high-velocity web platforms, mobile applications, and intelligent AI automation for ambitious brands worldwide.",
    url: "https://zeowlinfotech.com",
    siteName: "Zeowl Infotech",
    images: [
      {
        url: "/logo/zeowl-clean-logo.png",
        width: 1200,
        height: 630,
        alt: "Zeowl Infotech - Engineering Digital Experiences",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeowl Infotech | Engineering Digital Experiences",
    description:
      "Transform ideas into high-impact digital products. Full-stack development, UI/UX, and AI automation tailored for modern enterprises.",
    images: ["/logo/zeowl-clean-logo.png"],
    creator: "@zeowlinfotech",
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
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} ${spaceGrotesk.variable} ${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-brand-navy relative">
        <SmoothScrollProvider>
          <ZeowlLoader />
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
