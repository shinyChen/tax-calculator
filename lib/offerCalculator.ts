/**
 * Offer比较计算器
 * 计算整体年包（工资+年终奖+股票期权的税后收入总和）
 */

export interface OfferInput {
  annualSalary: number;        // 年税前工资
  specialDeductions?: number;  // 专项附加扣除（可选）
  otherDeductions?: number;    // 其他扣除（可选）
  bonus?: number;              // 年终奖（可选）
  stockOption?: {
    grantPrice: number;        // 施权价
    marketPrice: number;       // 行权日市场价
    shares: number;            // 股数
  };
}

export interface OfferResult {
  annualSalary: number;
  salaryNetIncome: number;         // 工资税后收入
  bonus?: number;
  bonusNetIncome?: number;          // 年终奖税后收入
  stockOptionIncome?: number;       // 股票期权所得
  stockOptionNetIncome?: number;    // 股票期权税后收入
  totalPackage: number;             // 整体年包（税后）
  details?: {
    monthlySalary: number;          // 月工资
    socialInsurance: number;        // 社保
    housingFund: number;            // 公积金
    specialDeductions?: number;     // 专项附加扣除
    otherDeductions?: number;       // 其他扣除
    taxableIncome: number;          // 应纳税所得额
    salaryBreakdown: {
      pension: number;              // 养老保险
      medical: number;              // 医疗保险
      unemployment: number;         // 失业保险
      housingFund: number;          // 公积金
    };
  };
  breakdown: {
    salaryTax: number;              // 工资个税
    bonusTax?: number;              // 年终奖个税
    stockOptionTax?: number;        // 股票期权个税
    totalTax: number;               // 总个税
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
    details: salaryResult.details,
    breakdown: {
      salaryTax,
      bonusTax: input.bonus ? bonusTax : undefined,
      stockOptionTax: stockOptionTax > 0 ? stockOptionTax : undefined,
      totalTax
    }
  };
}

/**
 * 计算工资个人所得税（简化版，使用累计预扣法）
 */
function calculateSalaryTax(
  annualSalary: number,
  specialDeductions?: number,
  otherDeductions?: number
): { tax: number; netSalary: number; details: OfferResult['details'] } {
  // 社保公积金（简化计算，按北京标准）
  const monthlySalary = annualSalary / 12;

  // 社保基数范围
  const socialInsuranceMin = 7162;
  const socialInsuranceMax = 35811;
  let socialInsuranceBase = monthlySalary;
  socialInsuranceBase = Math.max(socialInsuranceBase, socialInsuranceMin);
  socialInsuranceBase = Math.min(socialInsuranceBase, socialInsuranceMax);

  // 公积金基数范围
  const housingFundMin = 2540;
  const housingFundMax = 35811;
  let housingFundBase = monthlySalary;
  housingFundBase = Math.max(housingFundBase, housingFundMin);
  housingFundBase = Math.min(housingFundBase, housingFundMax);

  // 社保公积金费率
  const pensionRate = 0.08;
  const medicalRate = 0.02;
  const unemploymentRate = 0.005;
  const housingFundRate = 0.12;

  const monthlyPension = socialInsuranceBase * pensionRate;
  const monthlyMedical = socialInsuranceBase * medicalRate;
  const monthlyUnemployment = socialInsuranceBase * unemploymentRate;
  const monthlyHousingFund = housingFundBase * housingFundRate;

  const annualSocialInsurance = (monthlyPension + monthlyMedical + monthlyUnemployment) * 12;
  const annualHousingFund = monthlyHousingFund * 12;

  // 应纳税所得额
  const threshold = 60000;
  const taxableIncome = Math.max(0,
    annualSalary - annualSocialInsurance - annualHousingFund - threshold
    - (specialDeductions || 0) - (otherDeductions || 0)
  );

  // 计算个税
  const tax = calculateProgressiveTax(taxableIncome);
  const netSalary = annualSalary - annualSocialInsurance - annualHousingFund - tax;

  return {
    tax,
    netSalary,
    details: {
      monthlySalary,
      socialInsurance: annualSocialInsurance,
      housingFund: annualHousingFund,
      specialDeductions,
      otherDeductions,
      taxableIncome,
      salaryBreakdown: {
        pension: monthlyPension * 12,
        medical: monthlyMedical * 12,
        unemployment: monthlyUnemployment * 12,
        housingFund: annualHousingFund
      }
    }
  };
}

/**
 * 计算年终奖个人所得税（单独计税）
 */
function calculateBonusTax(bonus: number): { tax: number; netBonus: number } {
  const monthlyEquivalent = bonus / 12;
  const { taxRate, quickDeduction } = getMonthlyTaxRate(monthlyEquivalent);
  const tax = bonus * taxRate - quickDeduction;
  const netBonus = bonus - tax;

  return { tax, netBonus };
}

/**
 * 计算股票期权个人所得税（单独计税）
 */
function calculateStockOptionTax(option: {
  grantPrice: number;
  marketPrice: number;
  shares: number;
}): { tax: number; netIncome: number; optionIncome: number } {
  const optionIncome = (option.marketPrice - option.grantPrice) * option.shares;

  if (optionIncome <= 0) {
    return { tax: 0, netIncome: 0, optionIncome: 0 };
  }

  const { taxRate, quickDeduction } = getAnnualTaxRate(optionIncome);
  const tax = optionIncome * taxRate - quickDeduction;
  const netIncome = optionIncome - tax;

  return { tax, netIncome, optionIncome };
}

/**
 * 计算超额累进税（年度）
 */
function calculateProgressiveTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  const taxBrackets = [
    [36000, 0.03, 0],
    [144000, 0.1, 2520],
    [300000, 0.2, 16920],
    [420000, 0.25, 31920],
    [660000, 0.3, 52920],
    [960000, 0.35, 85920],
    [Infinity, 0.45, 181920]
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (taxableIncome <= upper) {
      return taxableIncome * rate - deduction;
    }
  }

  return taxableIncome * 0.45 - 181920;
}

/**
 * 月度税率表（用于年终奖）
 */
function getMonthlyTaxRate(monthlyAmount: number): { taxRate: number; quickDeduction: number } {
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
    [Infinity, 0.45, 15160]
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (monthlyAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 15160 };
}

/**
 * 年度税率表（用于股票期权）
 */
function getAnnualTaxRate(annualAmount: number): { taxRate: number; quickDeduction: number } {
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
    [Infinity, 0.45, 181920]
  ];

  for (const [upper, rate, deduction] of taxBrackets) {
    if (annualAmount <= upper) {
      return { taxRate: rate, quickDeduction: deduction };
    }
  }

  return { taxRate: 0.45, quickDeduction: 181920 };
}
