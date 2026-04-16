import type { Metadata } from "next";
import { Inter, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALBATROS. — Content, Marketing, Development & AI",
  description:
    "We think, you grow. Full-spectrum digital agency handling content creation, marketing strategy, web development, AI solutions, and growth consulting for ambitious brands.",
  keywords: [
    "marketing agency",
    "content creation",
    "web development",
    "AI solutions",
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
    title: "ALBATROS. — Content, Marketing, Development & AI",
    description:
      "We think, you grow — that's the deal. Full-spectrum digital partner for ambitious brands.",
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
      <body className={`${inter.variable} ${redHatMono.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
