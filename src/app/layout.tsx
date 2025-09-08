import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// import Header from "@/components/Header";
// import Footer from "@/components/Footer"; 에러 -> 상대경로로 변경
import Header from "../components/Header";
import Footer from "../components/Footer";
import DarkReaderFix from "../components/DarkReaderFix";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "디지털 창작소 - 3D 모델링과 코딩교육 커뮤니티",
  description: "3D 모델링과 코딩교육을 수강한 사람들이 모여, 디지털 기술을 함께 배우고 실습하며, 지역사회에 기여하는 다양한 프로젝트를 추진하는 커뮤니티입니다.",
  keywords: "디지털창작소, 3D모델링, 코딩교육, 강동오플제, 디지털기술, 커뮤니티",
  openGraph: {
    title: "디지털 창작소",
    description: "3D 모델링과 코딩교육 커뮤니티",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <div suppressHydrationWarning>
          <DarkReaderFix />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
