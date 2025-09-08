import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  // 컴파일러 옵션
  compiler: {
    // 개발 환경에서 hydration 경고 제거
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
