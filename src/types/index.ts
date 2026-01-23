// 用户输入信息
export interface TaxInput {
  annualSalary: number;         // 年度税前工资
  socialInsuranceBase?: number; // 社保基数(可选,默认为月工资)
  housingFundBase?: number;     // 公积金基数(可选,默认为月工资)
  housingFundRate?: number;     // 公积金个人费率(可选,默认为12%)
  specialDeductions?: number;   // 专项附加扣除(默认为0)
  otherDeductions?: number;     // 其他扣除(默认为0)
}

// 计算结果
export interface TaxResult {
  annualSalary: number;         // 年度税前工资
  monthlySalary: number;        // 月度税前工资
  socialInsurance: number;      // 社保个人缴纳(年)
  housingFund: number;          // 公积金个人缴纳(年)
  specialDeductions: number;    // 专项附加扣除(年)
  otherDeductions: number;      // 其他扣除(年)
  taxableIncome: number;        // 应纳税所得额(年)
  tax: number;                  // 个人所得税(年)
  netSalary: number;            // 税后收入(年)
  monthlyNetSalary: number;     // 月度税后收入
  breakdown: {
    pension: number;            // 养老保险(年)
    medical: number;            // 医疗保险(年)
    unemployment: number;       // 失业保险(年)
    housingFund: number;        // 公积金(年)
  };
}
