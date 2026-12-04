import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Vazirmatn } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090B10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mohammad Hossein — AI Engineer & Machine Learning Developer",
  description:
    "Personal portfolio of Mohammad Hossein (merkavii), an AI Engineer building intelligent systems, machine learning pipelines, RAG assistants, and computer vision applications.",
  keywords: [
    "Mohammad Hossein",
    "AI Engineer",
    "Machine Learning Developer",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "RAG",
    "CLIP",
    "FAISS",
    "FastAPI",
    "PyTorch",
    "merkavii",
  ],
  authors: [{ name: "Mohammad Hossein", url: "https://github.com/merkavii" }],
  openGraph: {
    title: "Mohammad Hossein — AI Engineer & Machine Learning Developer",
    description:
      "I build intelligent systems and transform machine learning concepts into practical, real-world applications.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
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
      dir="ltr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#090B10] text-[#F5F5F5] flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
