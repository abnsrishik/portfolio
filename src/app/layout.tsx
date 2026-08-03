import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A.B.N.S. Rishik | AI & ML Engineer",
  description:
    "Portfolio of A.B.N.S. Rishik – AI/ML student at SRM Institute, building agentic AI systems, automation tools, and full-stack applications.",
  openGraph: {
    title: "A.B.N.S. Rishik | AI & ML Engineer",
    description:
      "AI/ML student at SRM Institute building agentic systems, automation tools, and full-stack apps.",
    url: "https://abnsrishik.com",
    siteName: "A.B.N.S. Rishik",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A.B.N.S. Rishik | AI & ML Engineer",
    description: "AI/ML student building agentic systems and automation tools.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}