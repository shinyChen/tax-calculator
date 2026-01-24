import "../styles/global.less";

export const metadata = {
  title: "个人所得税计算器 - 北京2025",
  description: "北京个人所得税计算器，支持年度工资和年终奖单独计税计算",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
