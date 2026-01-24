/**
 * 年终奖单独计税计算器
 *
 * 计算公式：
 * 1. 将年终奖金额除以12，按其商数参照月度税率表确定适用税率和速算扣除数
 * 2. 应纳税额 = 年终奖金额 × 税率 - 速算扣除数
 */

import { calculateBonusTax as calcBonusTax } from "./tax/bonus";

export interface BonusInput {
  bonus: number; // 年终奖金额
}

export interface BonusResult {
  bonus: number; // 年终奖金额
  monthlyEquivalent: number; // 年终奖÷12
  taxRate: number; // 适用税率
  quickDeduction: number; // 速算扣除数
  tax: number; // 应纳税额
  netBonus: number; // 税后年终奖
}

/**
 * 计算年终奖个人所得税
 */
export function calculateBonusTax(input: BonusInput): BonusResult {
  const result = calcBonusTax(input.bonus);

  return {
    bonus: result.bonus,
    monthlyEquivalent: result.monthlyEquivalent,
    taxRate: result.taxRate,
    quickDeduction: result.quickDeduction,
    tax: result.tax,
    netBonus: result.netBonus,
  };
}

/**
 * 年终奖税率表数据（用于展示）
 */
export const BONUS_TAX_TABLE = [
  { monthlyRange: "不超过3,000元", taxRate: "3%", quickDeduction: "0" },
  { monthlyRange: "超过3,000元至12,000元", taxRate: "10%", quickDeduction: "210" },
  { monthlyRange: "超过12,000元至25,000元", taxRate: "20%", quickDeduction: "1,410" },
  { monthlyRange: "超过25,000元至35,000元", taxRate: "25%", quickDeduction: "2,660" },
  { monthlyRange: "超过35,000元至55,000元", taxRate: "30%", quickDeduction: "4,410" },
  { monthlyRange: "超过55,000元至80,000元", taxRate: "35%", quickDeduction: "7,160" },
  { monthlyRange: "超过80,000元", taxRate: "45%", quickDeduction: "15,160" },
];
