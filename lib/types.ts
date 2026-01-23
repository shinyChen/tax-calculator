export interface TaxInput {
  annualSalary: number;         // 年税前工资
  specialDeductions?: number;    // 专项附加扣除（年度）
  otherDeductions?: number;      // 其他扣除（年度）
}

export interface TaxResult {
  annualSalary: number;          // 年税前工资
  monthlySalary: number;         // 月工资
  socialInsurance: number;       // 年度社保总额
  housingFund: number;           // 年度公积金总额
  specialDeductions: number;     // 年度专项附加扣除
  otherDeductions: number;       // 年度其他扣除
  taxableIncome: number;         // 年度应纳税所得额
  tax: number;                   // 年度个人所得税
  netSalary: number;             // 年度税后收入
  monthlyNetSalary: number;      // 月度税后收入
  actualSocialInsuranceBase: number;  // 实际社保缴费基数（月）
  actualHousingFundBase: number;     // 实际公积金缴存基数（月）
  breakdown: {
    pension: number;             // 养老保险（年度）
    medical: number;             // 医疗保险（年度）
    unemployment: number;        // 失业保险（年度）
    housingFund: number;         // 公积金（年度）
  };
}
