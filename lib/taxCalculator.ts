import { TaxInput, TaxResult } from "./types";
import { calculateSalaryTax } from "./tax/salary";

/**
 * 北京个人所得税计算器(按年计算)
 * 根据用户输入的年工资计算个人所得税和税后收入
 */
export function calculateTax(input: TaxInput): TaxResult {
  const result = calculateSalaryTax(
    input.annualSalary,
    input.specialDeductions,
    input.otherDeductions
  );

  return {
    annualSalary: input.annualSalary,
    monthlySalary: result.monthlySalary,
    socialInsurance: result.socialInsurance,
    housingFund: result.housingFund,
    specialDeductions: result.specialDeductions || 0,
    otherDeductions: result.otherDeductions || 0,
    taxableIncome: result.taxableIncome,
    tax: result.tax,
    netSalary: result.netSalary,
    monthlyNetSalary: result.netSalary / 12,
    actualSocialInsuranceBase: result.actualSocialInsuranceBase,
    actualHousingFundBase: result.actualHousingFundBase,
    breakdown: result.salaryBreakdown,
  };
}
