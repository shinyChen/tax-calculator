/**
 * 年终奖单独计税计算器
 *
 * 计算公式：
 * 1. 将年终奖金额除以12，按其商数参照月度税率表确定适用税率和速算扣除数
 * 2. 应纳税额 = 年终奖金额 × 税率 - 速算扣除数
 */

export interface BonusInput {
  bonus: number;  // 年终奖金额
}

export interface BonusResult {
  bonus: number;           // 年终奖金额
  monthlyEquivalent: number; // 年终奖÷12
  taxRate: number;         // 适用税率
  quickDeduction: number;  // 速算扣除数
  tax: number;             // 应纳税额
  netBonus: number;        // 税后年终奖
}

/**
 * 计算年终奖个人所得税
 */
export function calculateBonusTax(input: BonusInput): BonusResult {
  const bonus = input.bonus;

  // 计算年终奖÷12的金额
  const monthlyEquivalent = bonus / 12;

  // 根据月度金额确定税率和速算扣除数
  const { taxRate, quickDeduction } = getTaxRateAndDeduction(monthlyEquivalent);

  // 计算应纳税额
  const tax = bonus * taxRate - quickDeduction;

  // 计算税后年终奖
  const netBonus = bonus - tax;

  return {
    bonus,
    monthlyEquivalent,
    taxRate,
    quickDeduction,
    tax,
    netBonus
  };
}

/**
 * 根据月度金额获取税率和速算扣除数
 * 参照月度税率表（年终奖单独计税）
 */
function getTaxRateAndDeduction(monthlyAmount: number): { taxRate: number; quickDeduction: number } {
  if (monthlyAmount <= 0) {
    return { taxRate: 0, quickDeduction: 0 };
  }

  // 月度税率表: [上限, 税率, 速算扣除数]
  const taxBrackets = [
    [3000, 0.03, 0],           // 不超过3000元: 3%
    [12000, 0.1, 210],         // 超过3000-12000元: 10%
    [25000, 0.2, 1410],        // 超过12000-25000元: 20%
    [35000, 0.25, 2660],       // 超过25000-35000元: 25%
    [55000, 0.3, 4410],        // 超过35000-55000元: 30%
    [80000, 0.35, 7160],       // 超过55000-80000元: 35%
    [Infinity, 0.45, 15160]    // 超过80000元: 45%
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (monthlyAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 15160 };
}

/**
 * 年终奖税率表数据（用于展示）
 */
export const BONUS_TAX_TABLE = [
  { monthlyRange: '不超过3,000元', taxRate: '3%', quickDeduction: '0' },
  { monthlyRange: '超过3,000元至12,000元', taxRate: '10%', quickDeduction: '210' },
  { monthlyRange: '超过12,000元至25,000元', taxRate: '20%', quickDeduction: '1,410' },
  { monthlyRange: '超过25,000元至35,000元', taxRate: '25%', quickDeduction: '2,660' },
  { monthlyRange: '超过35,000元至55,000元', taxRate: '30%', quickDeduction: '4,410' },
  { monthlyRange: '超过55,000元至80,000元', taxRate: '35%', quickDeduction: '7,160' },
  { monthlyRange: '超过80,000元', taxRate: '45%', quickDeduction: '15,160' }
];
