import "./globals.css";

export const metadata = {
  title: "个人所得税计算器 - 北京2025",
  description: "北京个人所得税计算器，支持年度工资和年终奖单独计税计算",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Reset and Base */
              *, *::before, *::after {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              html {
                font-size: 16px;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              body {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
                background-color: #f0f2f5;
                color: rgba(0, 0, 0, 0.85);
                line-height: 1.5715;
                font-size: 14px;
              }

              /* Layout */
              .container {
                min-height: 100vh;
                background: #f0f2f5;
                padding: 20px;
              }
              .wrapper {
                max-width: 1200px;
                margin: 0 auto;
              }

              /* Grid System */
              .ant-row {
                display: flex;
                flex-flow: row wrap;
              }
              .ant-col {
                position: relative;
                max-width: 100%;
                min-height: 1px;
              }
              .ant-col-8 {
                flex: 0 0 33.33333333%;
                max-width: 33.33333333%;
                padding: 0 8px;
              }

              /* Card */
              .ant-card {
                background: #fff;
                border: 1px solid #d9d9d9;
                border-radius: 6px;
                box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.03),
                            0 1px 6px -1px rgba(0, 0, 0, 0.02),
                            0 2px 4px 0 rgba(0, 0, 0, 0.02);
              }
              .ant-card-bordered {
                border: 1px solid #d9d9d9;
              }
              .ant-card-body {
                padding: 24px;
              }

              /* Menu */
              .ant-menu {
                background: #fff;
                border: none;
                list-style: none;
                display: flex;
                margin: 0;
                padding: 0;
              }
              .ant-menu-item {
                padding: 0 20px;
                height: 40px;
                line-height: 40px;
                cursor: pointer;
                color: rgba(0, 0, 0, 0.85);
                position: relative;
                transition: color 0.3s, cubic-bezier(0.645, 0.045, 0.355, 1);
              }
              .ant-menu-item a {
                color: inherit;
                text-decoration: none;
              }
              .ant-menu-item:hover {
                color: #1890ff;
              }
              .ant-menu-item-selected {
                color: #1890ff;
              }
              .ant-menu-item-selected::after {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 2px;
                background-color: #1890ff;
                content: '';
              }

              /* Button */
              .ant-btn {
                height: 38px;
                padding: 4px 15px;
                font-size: 14px;
                border-radius: 6px;
                border: 1px solid #d9d9d9;
                background: #fff;
                cursor: pointer;
                transition: all 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
                display: inline-block;
                line-height: 1.5715;
                font-weight: 400;
                white-space: nowrap;
                text-align: center;
              }
              .ant-btn-primary {
                background: #1890ff;
                border-color: #1890ff;
                color: #fff;
                text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.12);
                box-shadow: 0 2px 0 rgba(0, 0, 0, 0.045);
              }
              .ant-btn-primary:hover {
                background: #40a9ff;
                border-color: #40a9ff;
              }
              .ant-btn-lg {
                height: 40px;
                padding: 6.4px 15px;
                font-size: 16px;
                border-radius: 6px;
              }
              .ant-btn-block {
                width: 100%;
              }

              /* Input */
              .ant-input {
                height: 38px;
                padding: 4px 11px;
                font-size: 14px;
                border: 1px solid #d9d9d9;
                border-radius: 6px;
                outline: none;
                transition: all 0.2s;
                display: inline-block;
                width: 100%;
                color: rgba(0, 0, 0, 0.85);
                background-color: #fff;
                background-image: none;
              }
              .ant-input:hover {
                border-color: #40a9ff;
              }
              .ant-input:focus {
                border-color: #40a9ff;
                box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
                border-right-width: 1px;
              }
              .ant-input-lg {
                height: 40px;
                padding: 6.4px 11px;
                font-size: 16px;
              }

              /* Input Group (Affix wrapper) */
              .ant-input-affix-wrapper {
                display: inline-flex;
                width: 100%;
                padding: 4px 11px;
                border: 1px solid #d9d9d9;
                border-radius: 6px;
                transition: all 0.2s;
                background: #fff;
              }
              .ant-input-affix-wrapper:hover {
                border-color: #40a9ff;
              }
              .ant-input-affix-wrapper:focus,
              .ant-input-affix-wrapper-focused {
                border-color: #40a9ff;
                box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
              }
              .ant-input-affix-wrapper-lg {
                height: 40px;
                padding: 6.4px 11px;
              }
              .ant-input-prefix {
                margin-right: 8px;
                display: inline-flex;
                align-items: center;
              }

              /* Form */
              .ant-form {
                box-sizing: border-box;
              }
              .ant-form-item {
                margin-bottom: 24px;
                vertical-align: top;
              }
              .ant-form-item-label {
                display: inline-block;
                overflow: hidden;
                white-space: nowrap;
                text-align: left;
                vertical-align: middle;
                line-height: 1.5715;
              }
              .ant-form-item-label > label {
                color: rgba(0, 0, 0, 0.85);
                font-size: 14px;
              }
              .ant-form-item-required::before {
                display: inline-block;
                margin-right: 4px;
                color: #ff4d4f;
                font-size: 14px;
                font-family: SimSun, sans-serif;
                line-height: 1;
                content: '*';
              }
              .ant-form-item-control {
                display: flex;
                flex-direction: column;
              }
              .ant-form-item-control-input {
                min-height: 32px;
                position: relative;
              }
              .ant-form-item-control-input-content {
                flex: auto;
                max-width: 100%;
              }
              .ant-form-vertical .ant-form-item-label {
                padding: 0 0 8px;
                display: block;
                line-height: 1.5715;
              }

              /* Typography */
              .ant-typography {
                color: rgba(0, 0, 0, 0.85);
              }
              .ant-typography h2 {
                font-size: 24px;
                font-weight: 600;
                color: rgba(0, 0, 0, 0.85);
                margin-bottom: 8px;
                line-height: 1.35;
              }
              .ant-typography-secondary {
                color: rgba(0, 0, 0, 0.45);
              }

              /* Icon */
              .anticon {
                display: inline-block;
                color: inherit;
                font-style: normal;
                line-height: 0;
                text-align: center;
                text-transform: none;
                vertical-align: -0.125em;
                text-rendering: optimizelegibility;
                -webkit-font-smoothing: antialiased;
              }
              .anticon svg {
                display: inline-block;
              }
              .ant-input-prefix .anticon {
                color: rgba(0, 0, 0, 0.25);
              }
              .ant-btn-icon {
                display: inline-block;
                line-height: 1;
              }
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
