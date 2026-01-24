/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 生产环境移除 console (保留 error 和 warn)
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  // 禁用开发时的 X-Powered-By 头
  poweredByHeader: false,
};

module.exports = nextConfig;
