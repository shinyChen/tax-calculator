module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/offerCalculator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Offer比较计算器
 * 计算整体年包（工资+年终奖+股票期权的税后收入总和）
 */ __turbopack_context__.s([
    "calculateOffer",
    ()=>calculateOffer
]);
function calculateOffer(input) {
    // 1. 计算工资税后收入
    const salaryResult = calculateSalaryTax(input.annualSalary, input.specialDeductions, input.otherDeductions);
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
 */ function calculateSalaryTax(annualSalary, specialDeductions, otherDeductions) {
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
    const taxableIncome = Math.max(0, annualSalary - annualSocialInsurance - annualHousingFund - threshold - (specialDeductions || 0) - (otherDeductions || 0));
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
 */ function calculateBonusTax(bonus) {
    const monthlyEquivalent = bonus / 12;
    const { taxRate, quickDeduction } = getMonthlyTaxRate(monthlyEquivalent);
    const tax = bonus * taxRate - quickDeduction;
    const netBonus = bonus - tax;
    return {
        tax,
        netBonus
    };
}
/**
 * 计算股票期权个人所得税（单独计税）
 */ function calculateStockOptionTax(option) {
    const optionIncome = (option.marketPrice - option.grantPrice) * option.shares;
    if (optionIncome <= 0) {
        return {
            tax: 0,
            netIncome: 0,
            optionIncome: 0
        };
    }
    const { taxRate, quickDeduction } = getAnnualTaxRate(optionIncome);
    const tax = optionIncome * taxRate - quickDeduction;
    const netIncome = optionIncome - tax;
    return {
        tax,
        netIncome,
        optionIncome
    };
}
/**
 * 计算超额累进税（年度）
 */ function calculateProgressiveTax(taxableIncome) {
    if (taxableIncome <= 0) return 0;
    const taxBrackets = [
        [
            36000,
            0.03,
            0
        ],
        [
            144000,
            0.1,
            2520
        ],
        [
            300000,
            0.2,
            16920
        ],
        [
            420000,
            0.25,
            31920
        ],
        [
            660000,
            0.3,
            52920
        ],
        [
            960000,
            0.35,
            85920
        ],
        [
            Infinity,
            0.45,
            181920
        ]
    ];
    for (const [upper, rate, deduction] of taxBrackets){
        if (taxableIncome <= upper) {
            return taxableIncome * rate - deduction;
        }
    }
    return taxableIncome * 0.45 - 181920;
}
/**
 * 月度税率表（用于年终奖）
 */ function getMonthlyTaxRate(monthlyAmount) {
    if (monthlyAmount <= 0) {
        return {
            taxRate: 0,
            quickDeduction: 0
        };
    }
    const taxBrackets = [
        [
            3000,
            0.03,
            0
        ],
        [
            12000,
            0.1,
            210
        ],
        [
            25000,
            0.2,
            1410
        ],
        [
            35000,
            0.25,
            2660
        ],
        [
            55000,
            0.3,
            4410
        ],
        [
            80000,
            0.35,
            7160
        ],
        [
            Infinity,
            0.45,
            15160
        ]
    ];
    for (const [upper, rate, deduction] of taxBrackets){
        if (monthlyAmount <= upper) {
            return {
                taxRate: rate,
                quickDeduction: deduction
            };
        }
    }
    return {
        taxRate: 0.45,
        quickDeduction: 15160
    };
}
/**
 * 年度税率表（用于股票期权）
 */ function getAnnualTaxRate(annualAmount) {
    if (annualAmount <= 0) {
        return {
            taxRate: 0,
            quickDeduction: 0
        };
    }
    const taxBrackets = [
        [
            36000,
            0.03,
            0
        ],
        [
            144000,
            0.1,
            2520
        ],
        [
            300000,
            0.2,
            16920
        ],
        [
            420000,
            0.25,
            31920
        ],
        [
            660000,
            0.3,
            52920
        ],
        [
            960000,
            0.35,
            85920
        ],
        [
            Infinity,
            0.45,
            181920
        ]
    ];
    for (const [upper, rate, deduction] of taxBrackets){
        if (annualAmount <= upper) {
            return {
                taxRate: rate,
                quickDeduction: deduction
            };
        }
    }
    return {
        taxRate: 0.45,
        quickDeduction: 181920
    };
}
}),
"[project]/app/api/offer-calculate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$offerCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/offerCalculator.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const input = await request.json();
        // 验证必填字段
        if (input.annualSalary === undefined || input.annualSalary === null) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: annualSalary (年税前工资)'
            }, {
                status: 400
            });
        }
        // 执行计算
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$offerCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateOffer"])(input);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: result
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : '计算失败'
        }, {
            status: 400
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3a086e48._.js.map