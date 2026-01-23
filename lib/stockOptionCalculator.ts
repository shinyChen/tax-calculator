/**
 * 股票期权单独计税计算器
 *
 * 计算公式：
 * 1. 股票期权所得 = （行权日股票市场价 - 施权价）× 股数
 * 2. 将股票期权所得直接参照年度税率表确定适用税率和速算扣除数
 * 3. 应纳税额 = 股票期权所得 × 税率 - 速算扣除数
 */

export interface StockOptionInput {
  grantPrice: number;       // 施权价（行权价）
  marketPrice: number;      // 行权日股票市场价
  shares: number;           // 股数
}

export interface StockOptionResult {
  grantPrice: number;       // 施权价
  marketPrice: number;      // 行权日市场价
  shares: number;           // 股数
  optionIncome: number;     // 股票期权所得
  taxRate: number;         // 适用税率
  quickDeduction: number;  // 速算扣除数
  tax: number;             // 应纳税额
  netIncome: number;       // 税后收入
}

/**
 * 计算股票期权个人所得税
 */
export function calculateStockOptionTax(input: StockOptionInput): StockOptionResult {
  const { grantPrice, marketPrice, shares } = input;

  // 计算股票期权所得
  const optionIncome = (marketPrice - grantPrice) * shares;

  // 如果没有收益，不需要缴税
  if (optionIncome <= 0) {
    return {
      grantPrice,
      marketPrice,
      shares,
      optionIncome,
      taxRate: 0,
      quickDeduction: 0,
      tax: 0,
      netIncome: 0
    };
  }

  // 根据年度所得确定税率和速算扣除数
  const { taxRate, quickDeduction } = getTaxRateAndDeduction(optionIncome);

  // 计算应纳税额
  const tax = optionIncome * taxRate - quickDeduction;

  // 计算税后收入
  const netIncome = optionIncome - tax;

  return {
    grantPrice,
    marketPrice,
    shares,
    optionIncome,
    taxRate,
    quickDeduction,
    tax,
    netIncome
  };
}

/**
 * 根据年度所得获取税率和速算扣除数
 * 参照个人所得税税率表（股票期权单独计税）
 */
function getTaxRateAndDeduction(annualAmount: number): { taxRate: number; quickDeduction: number } {
  if (annualAmount <= 0) {
    return { taxRate: 0, quickDeduction: 0 };
  }

  // 年度税率表: [上限, 税率, 速算扣除数]
  const taxBrackets = [
    [36000, 0.03, 0],            // 不超过36000元: 3%
    [144000, 0.1, 2520],         // 超过36000-144000元: 10%
    [300000, 0.2, 16920],        // 超过144000-300000元: 20%
    [420000, 0.25, 31920],       // 超过300000-420000元: 25%
    [660000, 0.3, 52920],        // 超过420000-660000元: 30%
    [960000, 0.35, 85920],       // 超过660000-960000元: 35%
    [Infinity, 0.45, 181920]     // 超过960000元: 45%
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (annualAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 181920 };
}

/**
 * 股票期权税率表数据（用于展示）
 */
export const STOCK_OPTION_TAX_TABLE = [
  { range: '不超过36,000元', taxRate: '3%', quickDeduction: '0' },
  { range: '超过36,000元至144,000元', taxRate: '10%', quickDeduction: '2,520' },
  { range: '超过144,000元至300,000元', taxRate: '20%', quickDeduction: '16,920' },
  { range: '超过300,000元至420,000元', taxRate: '25%', quickDeduction: '31,920' },
  { range: '超过420,000元至660,000元', taxRate: '30%', quickDeduction: '52,920' },
  { range: '超过660,000元至960,000元', taxRate: '35%', quickDeduction: '85,920' },
  { range: '超过960,000元', taxRate: '45%', quickDeduction: '181,920' }
];
