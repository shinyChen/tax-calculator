/**
 * 股票期权单独计税计算器
 *
 * 计算公式：
 * 1. 股票期权所得 = （行权日股票市场价 - 施权价）× 股数
 * 2. 将股票期权所得直接参照年度税率表确定适用税率和速算扣除数
 * 3. 应纳税额 = 股票期权所得 × 税率 - 速算扣除数
 */

import { calculateStockOptionTax as calcStockOptionTax } from "./tax/stockOption";

export interface StockOptionInput {
  grantPrice: number; // 施权价（行权价）
  marketPrice: number; // 行权日股票市场价
  shares: number; // 股数
}

export interface StockOptionResult {
  grantPrice: number; // 施权价
  marketPrice: number; // 行权日市场价
  shares: number; // 股数
  optionIncome: number; // 股票期权所得
  taxRate: number; // 适用税率
  quickDeduction: number; // 速算扣除数
  tax: number; // 应纳税额
  netIncome: number; // 税后收入
}

/**
 * 计算股票期权个人所得税
 */
export function calculateStockOptionTax(input: StockOptionInput): StockOptionResult {
  const result = calcStockOptionTax(input);

  return {
    grantPrice: result.grantPrice,
    marketPrice: result.marketPrice,
    shares: result.shares,
    optionIncome: result.optionIncome,
    taxRate: result.taxRate,
    quickDeduction: result.quickDeduction,
    tax: result.tax,
    netIncome: result.netIncome,
  };
}

/**
 * 股票期权税率表数据（用于展示）
 */
export const STOCK_OPTION_TAX_TABLE = [
  { range: "不超过36,000元", taxRate: "3%", quickDeduction: "0" },
  { range: "超过36,000元至144,000元", taxRate: "10%", quickDeduction: "2,520" },
  { range: "超过144,000元至300,000元", taxRate: "20%", quickDeduction: "16,920" },
  { range: "超过300,000元至420,000元", taxRate: "25%", quickDeduction: "31,920" },
  { range: "超过420,000元至660,000元", taxRate: "30%", quickDeduction: "52,920" },
  { range: "超过660,000元至960,000元", taxRate: "35%", quickDeduction: "85,920" },
  { range: "超过960,000元", taxRate: "45%", quickDeduction: "181,920" },
];
