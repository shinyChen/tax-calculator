/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 优化 CSS 加载
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // 确保样式正确加载
  experimental: {
    optimizeCss: true,
  },
};

module.exports = nextConfig;
