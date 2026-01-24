/**
 * 年终奖个人所得税计算
 */

import { getMonthlyTaxRate } from "./rates";

export interface BonusTaxResult {
  tax: number;
  netBonus: number;
  bonus: number;
  monthlyEquivalent: number;
  taxRate: number;
  quickDeduction: number;
}

/**
 * 计算年终奖个人所得税（单独计税）
 */
export function calculateBonusTax(bonus: number): BonusTaxResult {
  const monthlyEquivalent = bonus / 12;
  const { taxRate, quickDeduction } = getMonthlyTaxRate(monthlyEquivalent);
  const tax = bonus * taxRate - quickDeduction;
  const netBonus = bonus - tax;

  return {
    tax,
    netBonus,
    bonus,
    monthlyEquivalent,
    taxRate,
    quickDeduction,
  };
}
