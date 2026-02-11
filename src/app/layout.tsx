import type { Metadata } from "next";
import { Caveat, Lora, Nunito } from "next/font/google";
import { GlobalMusicPlayer } from "@/components/GlobalMusicPlayer";
import "../styles/globals.css";

const titleFont = Lora({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const bodyFont = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const letterFont = Caveat({
  variable: "--font-letter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Valentine Letter",
  description: "A romantic animated Valentine letter website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${titleFont.variable} ${bodyFont.variable} ${letterFont.variable} antialiased`}>
        <GlobalMusicPlayer />
        {children}
      </body>
    </html>
  );
}
