/**
 * 工资个人所得税计算
 */

import { calculateProgressiveTax } from "./rates";

export interface SalaryTaxInput {
  annualSalary: number;
  specialDeductions?: number;
  otherDeductions?: number;
}

export interface SalaryTaxResult {
  tax: number;
  netSalary: number;
  monthlySalary: number;
  socialInsurance: number;
  housingFund: number;
  actualSocialInsuranceBase: number;
  actualHousingFundBase: number;
  specialDeductions?: number;
  otherDeductions?: number;
  taxableIncome: number;
  salaryBreakdown: {
    pension: number;
    medical: number;
    unemployment: number;
    housingFund: number;
  };
}

/**
 * 计算工资个人所得税（使用累计预扣法）
 */
export function calculateSalaryTax(
  annualSalary: number,
  specialDeductions?: number,
  otherDeductions?: number
): SalaryTaxResult {
  // 社保公积金（简化计算，按北京标准）
  const monthlySalary = annualSalary / 12;

  // 社保基数范围（北京2025标准）
  const socialInsuranceMin = 7162;
  const socialInsuranceMax = 35811;
  let socialInsuranceBase = monthlySalary;
  socialInsuranceBase = Math.max(socialInsuranceBase, socialInsuranceMin);
  socialInsuranceBase = Math.min(socialInsuranceBase, socialInsuranceMax);

  // 公积金基数范围（北京2025标准）
  const housingFundMin = 2540;
  const housingFundMax = 35811;
  let housingFundBase = monthlySalary;
  housingFundBase = Math.max(housingFundBase, housingFundMin);
  housingFundBase = Math.min(housingFundBase, housingFundMax);

  // 社保公积金费率（个人部分）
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
  const taxableIncome =
    annualSalary -
    annualSocialInsurance -
    annualHousingFund -
    threshold -
    (specialDeductions || 0) -
    (otherDeductions || 0);

  // 计算个税
  const tax = calculateProgressiveTax(Math.max(0, taxableIncome));
  const netSalary = annualSalary - annualSocialInsurance - annualHousingFund - tax;

  return {
    tax,
    netSalary,
    monthlySalary,
    socialInsurance: annualSocialInsurance,
    housingFund: annualHousingFund,
    actualSocialInsuranceBase: socialInsuranceBase,
    actualHousingFundBase: housingFundBase,
    specialDeductions,
    otherDeductions,
    taxableIncome: Math.max(0, taxableIncome),
    salaryBreakdown: {
      pension: monthlyPension * 12,
      medical: monthlyMedical * 12,
      unemployment: monthlyUnemployment * 12,
      housingFund: annualHousingFund,
    },
  };
}
