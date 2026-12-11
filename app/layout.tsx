import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
});

// Chữ Hán chỉ để trang trí nên dùng font hệ thống: web font Hán kéo về hàng chục file
// (~1.6MB) và hàng trăm @font-face, làm trang giật trên điện thoại.
const HAN_FONTS = "'Songti SC', 'Noto Serif CJK SC', 'Noto Serif SC', 'Source Han Serif SC', STSong, SimSun";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Thiên Các · 天閣",
  description: "Nơi vạn quyển hội tụ — Đọc truyện tiên hiệp, kiếm hiệp, huyền ảo.",
  icons: {
    icon: "/seal.svg",
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/seal.svg",
  },
  appleWebApp: {
    capable: true,
    title: "Thiên Các",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5EFE3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${notoSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
      style={{
        "--font-sans-tvc": "var(--font-be-vietnam-pro), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        "--font-serif-vn": "var(--font-noto-serif), Georgia, serif",
        "--font-serif-han": `var(--font-noto-serif), ${HAN_FONTS}, serif`,
        "--font-display-han": `${HAN_FONTS}, cursive`,
        "--font-reader": "var(--font-noto-serif), Georgia, serif",
        "--font-mono-tvc": "var(--font-jetbrains-mono), 'SF Mono', Menlo, monospace",
      } as React.CSSProperties}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
