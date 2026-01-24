# 个人所得税计算器

一个功能完整的个人所得税计算器,支持多城市社保公积金计算,可以准确计算税后收入。

## 功能特点

- 支持中国主要城市(北京、上海、广州、深圳、杭州、成都、南京、武汉)
- 自动计算社保(养老、医疗、失业保险)
- 自动计算公积金
- 支持专项附加扣除(子女教育、赡养老人等)
- 支持其他扣除(商业保险、企业年金等)
- 采用2019年新税法7级超额累进税率
- 精美的响应式Web界面
- RESTful API接口

## 技术栈

- **后端**: Node.js + Express + TypeScript
- **前端**: HTML + CSS + JavaScript (原生)
- **构建工具**: TypeScript Compiler + ts-node + nodemon

## 项目结构

```
tax-calculator/
├── src/
│   ├── public/           # 静态文件
│   │   └── index.html   # 前端页面
│   ├── services/        # 业务逻辑
│   │   ├── cityConfig.ts       # 城市配置
│   │   └── taxCalculator.ts    # 个税计算逻辑
│   ├── types/           # TypeScript类型定义
│   │   └── index.ts
│   └── server.ts        # Express服务器
├── package.json
├── tsconfig.json
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务将在 `http://localhost:3000` 启动。

### 3. 构建生产版本

```bash
npm run build
```

编译后的文件将输出到 `dist/` 目录。

### 4. 启动生产服务器

```bash
npm start
```

## 使用说明

### Web界面使用

1. 打开浏览器访问 `http://localhost:3000`
2. 选择你的城市
3. 选择当前月份(必填)
4. 输入税前工资(必填)
5. 输入之前月份已缴税额(可选,默认为0)
6. 可选输入:
   - 社保基数(默认为税前工资)
   - 公积金基数(默认为税前工资)
   - 公积金比例(默认为城市标准)
   - 专项附加扣除(如子女教育、房贷利息等)
   - 其他扣除(如商业保险等)
7. 点击"开始计算"按钮
8. 查看详细的计算结果,包括:
   - 本月税后工资
   - 本月应扣缴税额
   - 累计应纳税所得额
   - 累计应纳税额
   - 详细扣除明细

### API接口使用

#### 获取支持的城市列表

```bash
GET /api/cities
```

响应:

```json
{
  "cities": ["北京", "上海", "广州", "深圳", "杭州", "成都", "南京", "武汉"]
}
```

#### 计算个人所得税

```bash
POST /api/calculate
Content-Type: application/json

{
  "city": "北京",
  "month": 4,
  "grossSalary": 20000,
  "previousTax": 1260,
  "socialInsuranceBase": 20000,
  "housingFundBase": 20000,
  "housingFundRate": 0.12,
  "specialDeductions": 1000,
  "otherDeductions": 500
}
```

响应:

```json
{
  "success": true,
  "data": {
    "month": 4,
    "grossSalary": 20000,
    "socialInsurance": 2100,
    "housingFund": 2400,
    "specialDeductions": 1000,
    "otherDeductions": 500,
    "cumulativeTaxableIncome": 38000,
    "cumulativeTax": 1280,
    "previousTax": 1260,
    "currentMonthTax": 20,
    "netSalary": 15080,
    "breakdown": {
      "pension": 1600,
      "medical": 400,
      "unemployment": 100,
      "housingFund": 2400
    }
  }
}
```

## 计算说明

### 累计预扣法计算公式

中国个人所得税采用**累计预扣法**计算:

```
累计应纳税所得额 = 累计收入 - 累计基本减除费用 - 累计专项扣除 - 累计专项附加扣除 - 累计其他扣除
累计应纳税额 = 累计应纳税所得额 × 税率 - 速算扣除数
本月应扣缴税额 = 累计应纳税额 - 已累计预扣缴税额
税后工资 = 税前工资 - 社保 - 公积金 - 本月应扣缴税额
```

其中:

- 累计基本减除费用: 5000元/月 × 累计月份数
- 累计专项扣除: 社保 + 公积金(按月累计)
- 累计专项附加扣除: 子女教育、赡养老人等(按月累计)
- 已累计预扣缴税额: 本年度之前月份已预扣缴的税额

### 个人所得税税率表(年度累计7级超额累进)

| 级数 | 累计预扣预缴应纳税所得额       | 税率 | 速算扣除数 |
| ---- | ------------------------------ | ---- | ---------- |
| 1    | 不超过36,000元                 | 3%   | 0          |
| 2    | 超过36,000元至144,000元的部分  | 10%  | 2,520      |
| 3    | 超过144,000元至300,000元的部分 | 20%  | 16,920     |
| 4    | 超过300,000元至420,000元的部分 | 25%  | 31,920     |
| 5    | 超过420,000元至660,000元的部分 | 30%  | 52,920     |
| 6    | 超过660,000元至960,000元的部分 | 35%  | 85,920     |
| 7    | 超过960,000元的部分            | 45%  | 181,920    |

## 注意事项

1. 本计算器采用**累计预扣法**,符合中国2019年新税法规定
2. 需要输入当前月份和之前月份已缴税额,才能准确计算本月应扣缴税额
3. 社保基数不能低于城市规定的下限
4. 公积金基数有上下限限制
5. 公积金比例一般为5%-12%,具体看城市政策
6. 专项附加扣除需要符合国家相关政策
7. 本计算结果仅供参考,实际工资以公司发放为准

### 使用示例

**示例1: 1月份计算**

- 城市: 北京
- 月份: 1
- 税前工资: 20,000元
- 之前已缴税额: 0元
- 结果: 本月应扣缴税额 315元,税后工资 15,185元

**示例2: 4月份计算(税率跳变)**

- 城市: 北京
- 月份: 4
- 税前工资: 20,000元
- 之前已缴税额: 1,260元(前3个月累计)
- 结果: 本月应扣缴税额 420元,税后工资 15,080元
- 说明: 累计应纳税所得额超过36,000元,税率跳到10%

## 开发说明

### 添加新城市

在 `src/services/cityConfig.ts` 文件中添加新的城市配置:

```typescript
export const cityConfigs: Record<string, CityConfig> = {
  // ... 现有城市
  新城市: {
    name: "新城市",
    pensionRate: 0.08,
    medicalRate: 0.02,
    unemploymentRate: 0.005,
    housingFundMin: 2000,
    housingFundMax: 30000,
    housingFundRate: 0.12,
    threshold: 4000,
  },
};
```

### 自定义端口

设置环境变量 `PORT`:

```bash
PORT=8080 npm run dev
```

## 许可证

MIT License
