/**
 * 税率表相关工具函数
 */

export interface TaxRate {
  taxRate: number;
  quickDeduction: number;
}

/**
 * 月度税率表（用于年终奖）
 */
export function getMonthlyTaxRate(monthlyAmount: number): TaxRate {
  if (monthlyAmount <= 0) {
    return { taxRate: 0, quickDeduction: 0 };
  }

  const taxBrackets = [
    [3000, 0.03, 0],
    [12000, 0.1, 210],
    [25000, 0.2, 1410],
    [35000, 0.25, 2660],
    [55000, 0.3, 4410],
    [80000, 0.35, 7160],
    [Infinity, 0.45, 15160],
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (monthlyAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 15160 };
}

/**
 * 年度税率表（用于股票期权和工资个税）
 */
export function getAnnualTaxRate(annualAmount: number): TaxRate {
  if (annualAmount <= 0) {
    return { taxRate: 0, quickDeduction: 0 };
  }

  const taxBrackets = [
    [36000, 0.03, 0],
    [144000, 0.1, 2520],
    [300000, 0.2, 16920],
    [420000, 0.25, 31920],
    [660000, 0.3, 52920],
    [960000, 0.35, 85920],
    [Infinity, 0.45, 181920],
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (annualAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 181920 };
}

/**
 * 计算超额累进税（年度）
 */
export function calculateProgressiveTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  const { taxRate, quickDeduction } = getAnnualTaxRate(taxableIncome);
  return taxableIncome * taxRate - quickDeduction;
}
