import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Waitlist Referral | POSTCABINETS",
  description: "Waitlist pages where every signup gets a referral link. 登録した人に紹介リンクを渡せる、事前登録ページのアプリです。",
  openGraph: {
    title: "Waitlist Referral",
    description: "Waitlist pages where every signup gets a referral link. 登録した人に紹介リンクを渡せる、事前登録ページのアプリです。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
