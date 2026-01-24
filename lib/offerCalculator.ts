/**
 * Offer比较计算器
 * 计算整体年包（工资+年终奖+股票期权的税后收入总和）
 */

import { calculateSalaryTax } from "./tax/salary";
import { calculateBonusTax } from "./tax/bonus";
import { calculateStockOptionTax } from "./tax/stockOption";

export interface OfferInput {
  annualSalary: number; // 年税前工资
  specialDeductions?: number; // 专项附加扣除（可选）
  otherDeductions?: number; // 其他扣除（可选）
  bonus?: number; // 年终奖（可选）
  stockOption?: {
    grantPrice: number; // 施权价
    marketPrice: number; // 行权日市场价
    shares: number; // 股数
  };
}

export interface OfferResult {
  annualSalary: number;
  salaryNetIncome: number; // 工资税后收入
  bonus?: number;
  bonusNetIncome?: number; // 年终奖税后收入
  stockOptionIncome?: number; // 股票期权所得
  stockOptionNetIncome?: number; // 股票期权税后收入
  totalPackage: number; // 整体年包（税后）
  details?: {
    monthlySalary: number; // 月工资
    socialInsurance: number; // 社保
    housingFund: number; // 公积金
    specialDeductions?: number; // 专项附加扣除
    otherDeductions?: number; // 其他扣除
    taxableIncome: number; // 应纳税所得额
    salaryBreakdown: {
      pension: number; // 养老保险
      medical: number; // 医疗保险
      unemployment: number; // 失业保险
      housingFund: number; // 公积金
    };
  };
  breakdown: {
    salaryTax: number; // 工资个税
    bonusTax?: number; // 年终奖个税
    stockOptionTax?: number; // 股票期权个税
    totalTax: number; // 总个税
  };
}

/**
 * 计算单个Offer的整体年包
 */
export function calculateOffer(input: OfferInput): OfferResult {
  // 1. 计算工资税后收入
  const salaryResult = calculateSalaryTax(
    input.annualSalary,
    input.specialDeductions,
    input.otherDeductions
  );
  const salaryNetIncome = salaryResult.netSalary;
  const salaryTax = salaryResult.tax;

  // 2. 计算年终奖税后收入
  let bonusNetIncome = 0;
  let bonusTax = 0;
  if (input.bonus && input.bonus > 0) {
    const bonusResult = calculateBonusTax(input.bonus);
    bonusNetIncome = bonusResult.netBonus;
    bonusTax = bonusResult.tax;
  }

  // 3. 计算股票期权税后收入
  let stockOptionIncome = 0;
  let stockOptionNetIncome = 0;
  let stockOptionTax = 0;
  if (input.stockOption) {
    const optionResult = calculateStockOptionTax(input.stockOption);
    stockOptionIncome = optionResult.optionIncome;
    stockOptionNetIncome = optionResult.netIncome;
    stockOptionTax = optionResult.tax;
  }

  // 4. 计算整体年包（税后）
  const totalPackage = salaryNetIncome + bonusNetIncome + stockOptionNetIncome;
  const totalTax = salaryTax + bonusTax + stockOptionTax;

  return {
    annualSalary: input.annualSalary,
    salaryNetIncome,
    bonus: input.bonus,
    bonusNetIncome: input.bonus ? bonusNetIncome : undefined,
    stockOptionIncome: stockOptionIncome > 0 ? stockOptionIncome : undefined,
    stockOptionNetIncome: stockOptionNetIncome > 0 ? stockOptionNetIncome : undefined,
    totalPackage,
    details: salaryResult,
    breakdown: {
      salaryTax,
      bonusTax: input.bonus ? bonusTax : undefined,
      stockOptionTax: stockOptionTax > 0 ? stockOptionTax : undefined,
      totalTax,
    },
  };
}
