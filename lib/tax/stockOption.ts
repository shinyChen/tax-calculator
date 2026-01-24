/**
 * 股票期权个人所得税计算
 */

import { getAnnualTaxRate } from "./rates";

export interface StockOptionInput {
  grantPrice: number;
  marketPrice: number;
  shares: number;
}

export interface StockOptionTaxResult {
  tax: number;
  netIncome: number;
  optionIncome: number;
  grantPrice: number;
  marketPrice: number;
  shares: number;
  taxRate: number;
  quickDeduction: number;
}

/**
 * 计算股票期权个人所得税（单独计税）
 */
export function calculateStockOptionTax(option: StockOptionInput): StockOptionTaxResult {
  const { grantPrice, marketPrice, shares } = option;
  const optionIncome = (marketPrice - grantPrice) * shares;

  if (optionIncome <= 0) {
    return {
      tax: 0,
      netIncome: 0,
      optionIncome: 0,
      grantPrice,
      marketPrice,
      shares,
      taxRate: 0,
      quickDeduction: 0,
    };
  }

  const { taxRate, quickDeduction } = getAnnualTaxRate(optionIncome);
  const tax = optionIncome * taxRate - quickDeduction;
  const netIncome = optionIncome - tax;

  return {
    tax,
    netIncome,
    optionIncome,
    grantPrice,
    marketPrice,
    shares,
    taxRate,
    quickDeduction,
  };
}
