import { TaxInput, TaxResult } from './types';

/**
 * 北京2025年社保公积金配置
 */
const BEIJING_2025_CONFIG = {
  // 社保缴费基数 (2025年7月起)
  socialInsuranceMin: 7162,        // 月缴费基数下限
  socialInsuranceMax: 35811,       // 月缴费基数上限

  // 社保个人缴费比例
  pensionRate: 0.08,               // 养老保险 8%
  medicalRate: 0.02,               // 医疗保险 2%
  unemploymentRate: 0.005,         // 失业保险 0.5%

  // 公积金缴存基数 (2025年7月1日起)
  housingFundMin: 2540,            // 月缴存基数下限
  housingFundMax: 35811,           // 月缴存基数上限
  housingFundDefaultRate: 0.12,    // 默认缴存比例 12%
};

/**
 * 北京个人所得税计算器(按年计算)
 * 根据用户输入的年工资计算个人所得税和税后收入
 */
export function calculateTax(input: TaxInput): TaxResult {
  // 计算月工资
  const monthlySalary = input.annualSalary / 12;

  // 自动确定社保基数：根据月工资在上下限范围内确定
  // 如果月工资低于下限，使用下限；如果高于上限，使用上限；否则使用月工资
  let socialInsuranceBase = monthlySalary;
  socialInsuranceBase = Math.max(socialInsuranceBase, BEIJING_2025_CONFIG.socialInsuranceMin);
  socialInsuranceBase = Math.min(socialInsuranceBase, BEIJING_2025_CONFIG.socialInsuranceMax);

  // 自动确定公积金基数：根据月工资在上下限范围内确定
  let housingFundBase = monthlySalary;
  housingFundBase = Math.max(housingFundBase, BEIJING_2025_CONFIG.housingFundMin);
  housingFundBase = Math.min(housingFundBase, BEIJING_2025_CONFIG.housingFundMax);

  // 公积金费率使用默认12%
  const housingFundRate = BEIJING_2025_CONFIG.housingFundDefaultRate;

  // 计算月度社保
  const monthlyPension = socialInsuranceBase * BEIJING_2025_CONFIG.pensionRate;           // 养老保险
  const monthlyMedical = socialInsuranceBase * BEIJING_2025_CONFIG.medicalRate;           // 医疗保险
  const monthlyUnemployment = socialInsuranceBase * BEIJING_2025_CONFIG.unemploymentRate; // 失业保险
  const monthlySocialInsurance = monthlyPension + monthlyMedical + monthlyUnemployment;   // 社保总额(月)

  // 计算月度公积金
  const monthlyHousingFund = housingFundBase * housingFundRate;  // 公积金(月)

  // 年度专项附加扣除和其他扣除
  const annualSpecialDeductions = input.specialDeductions || 0;
  const annualOtherDeductions = input.otherDeductions || 0;

  // 年度社保和公积金
  const annualSocialInsurance = monthlySocialInsurance * 12;
  const annualHousingFund = monthlyHousingFund * 12;

  // 计算年度应纳税所得额
  // 应纳税所得额 = 年工资 - 60000(起征点) - 社保 - 公积金 - 专项附加扣除 - 其他扣除
  const basicDeduction = 60000;  // 年度基本减除费用
  const taxableIncome = Math.max(0,
    input.annualSalary - basicDeduction - annualSocialInsurance - annualHousingFund - annualSpecialDeductions - annualOtherDeductions
  );

  // 计算年度个人所得税(使用7级超额累进税率)
  const annualTax = calculateYearlyProgressiveTax(taxableIncome);

  // 计算年度税后收入
  const annualNetSalary = input.annualSalary - annualSocialInsurance - annualHousingFund - annualTax;

  // 计算月度税后收入
  const monthlyNetSalary = annualNetSalary / 12;

  return {
    annualSalary: input.annualSalary,
    monthlySalary,
    socialInsurance: annualSocialInsurance,
    housingFund: annualHousingFund,
    specialDeductions: annualSpecialDeductions,
    otherDeductions: annualOtherDeductions,
    taxableIncome,
    tax: annualTax,
    netSalary: annualNetSalary,
    monthlyNetSalary,
    actualSocialInsuranceBase: socialInsuranceBase,
    actualHousingFundBase: housingFundBase,
    breakdown: {
      pension: monthlyPension * 12,
      medical: monthlyMedical * 12,
      unemployment: monthlyUnemployment * 12,
      housingFund: annualHousingFund
    }
  };
}

/**
 * 计算年度超额累进税率
 * 2019年新税法7级超额累进税率表(按年计算)
 *
 * 级数  应纳税所得额              税率  速算扣除数
 * 1     不超过36,000元的部分       3%    0
 * 2     超过36,000元至144,000元的部分  10%   2,520
 * 3     超过144,000元至300,000元的部分 20%   16,920
 * 4     超过300,000元至420,000元的部分 25%   31,920
 * 5     超过420,000元至660,000元的部分 30%   52,920
 * 6     超过660,000元至960,000元的部分 35%   85,920
 * 7     超过960,000元的部分         45%   181,920
 */
function calculateYearlyProgressiveTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;

  // 年度税率表: [上限, 税率, 速算扣除数]
  const taxBrackets = [
    [36000, 0.03, 0],           // 不超过36,000元: 3%
    [144000, 0.1, 2520],        // 超过36,000-144,000元: 10%
    [300000, 0.2, 16920],       // 超过144,000-300,000元: 20%
    [420000, 0.25, 31920],      // 超过300,000-420,000元: 25%
    [660000, 0.3, 52920],       // 超过420,000-660,000元: 30%
    [960000, 0.35, 85920],      // 超过660,000-960,000元: 35%
    [Infinity, 0.45, 181920]    // 超过960,000元: 45%
  ];

  for (const [upper, rate, quickDeduction] of taxBrackets) {
    if (taxableIncome <= upper) {
      return taxableIncome * rate - quickDeduction;
    }
  }

  return 0;
}
