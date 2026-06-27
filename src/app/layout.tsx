import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import BackgroundEffects from "@/components/fitness/BackgroundEffects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Precision Fitness Studio | Transform Your Body. Elevate Your Life.",
  description: "Experience the future of fitness at Precision Fitness Studio. World-class equipment, elite trainers, and AI-powered workouts designed for peak performance.",
  keywords: ["Precision Fitness", "luxury gym", "personal training", "fitness studio", "AI fitness", "cyberpunk gym"],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>",
  },
  openGraph: {
    title: "Precision Fitness Studio",
    description: "Transform Your Body. Elevate Your Life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#08080a] text-[#f4f4f5] overflow-x-hidden relative`}
      >
        <BackgroundEffects />
        {children}
        <Toaster />
      </body>
    </html>
  );
}