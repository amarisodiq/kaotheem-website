import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaotheem.com"),

  title: {
    default: "Kaotheem Energy Services Ltd",
    template: "%s | Kaotheem Energy Services Ltd",
  },

  description:
    "Kaotheem Energy Services Ltd is a Nigerian engineering and industrial services company providing non-destructive testing (NDT), advanced NDT, industrial inspection, asset integrity, engineering, equipment solutions and offshore support services.",

  applicationName: "Kaotheem Energy Services Ltd",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Kaotheem Energy Services Ltd",
    description:
      "Professional NDT, advanced inspection, asset integrity, engineering and industrial services in Nigeria.",
    url: "https://kaotheem.com",
    siteName: "Kaotheem Energy Services Ltd",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kaotheem Energy Services Ltd",
    description:
      "NDT, industrial inspection, asset integrity and engineering services in Nigeria.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
