import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALBATROS. — Marketing Agency",
  description:
    "We take your big ideas and turn them into clear, winning strategies. From brand strategy to full-scale execution, we're here every step of the way.",
  keywords: [
    "marketing agency",
    "brand strategy",
    "digital marketing",
    "growth consulting",
    "ALBATROS",
  ],
  authors: [{ name: "ALBATROS" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "ALBATROS. — Marketing Agency",
    description:
      "We think, you grow — that's the deal. Premium marketing strategies for ambitious brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
