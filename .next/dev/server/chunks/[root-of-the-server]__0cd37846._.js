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
"[project]/lib/taxCalculator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateTax",
    ()=>calculateTax
]);
/**
 * 北京2025年社保公积金配置
 */ const BEIJING_2025_CONFIG = {
    // 社保缴费基数 (2025年7月起)
    socialInsuranceMin: 7162,
    socialInsuranceMax: 35811,
    // 社保个人缴费比例
    pensionRate: 0.08,
    medicalRate: 0.02,
    unemploymentRate: 0.005,
    // 公积金缴存基数 (2025年7月1日起)
    housingFundMin: 2540,
    housingFundMax: 35811,
    housingFundDefaultRate: 0.12
};
function calculateTax(input) {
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
    const monthlyPension = socialInsuranceBase * BEIJING_2025_CONFIG.pensionRate; // 养老保险
    const monthlyMedical = socialInsuranceBase * BEIJING_2025_CONFIG.medicalRate; // 医疗保险
    const monthlyUnemployment = socialInsuranceBase * BEIJING_2025_CONFIG.unemploymentRate; // 失业保险
    const monthlySocialInsurance = monthlyPension + monthlyMedical + monthlyUnemployment; // 社保总额(月)
    // 计算月度公积金
    const monthlyHousingFund = housingFundBase * housingFundRate; // 公积金(月)
    // 年度专项附加扣除和其他扣除
    const annualSpecialDeductions = input.specialDeductions || 0;
    const annualOtherDeductions = input.otherDeductions || 0;
    // 年度社保和公积金
    const annualSocialInsurance = monthlySocialInsurance * 12;
    const annualHousingFund = monthlyHousingFund * 12;
    // 计算年度应纳税所得额
    // 应纳税所得额 = 年工资 - 60000(起征点) - 社保 - 公积金 - 专项附加扣除 - 其他扣除
    const basicDeduction = 60000; // 年度基本减除费用
    const taxableIncome = Math.max(0, input.annualSalary - basicDeduction - annualSocialInsurance - annualHousingFund - annualSpecialDeductions - annualOtherDeductions);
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
 */ function calculateYearlyProgressiveTax(taxableIncome) {
    if (taxableIncome <= 0) return 0;
    // 年度税率表: [上限, 税率, 速算扣除数]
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
        ] // 超过960,000元: 45%
    ];
    for (const [upper, rate, quickDeduction] of taxBrackets){
        if (taxableIncome <= upper) {
            return taxableIncome * rate - quickDeduction;
        }
    }
    return 0;
}
}),
"[project]/app/api/calculate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$taxCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/taxCalculator.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const input = await request.json();
        // 验证必填字段
        if (!input.annualSalary) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: annualSalary (年工资)'
            }, {
                status: 400
            });
        }
        // 验证工资数额
        if (input.annualSalary < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '年工资不能为负数'
            }, {
                status: 400
            });
        }
        // 执行计算
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$taxCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateTax"])(input);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0cd37846._.js.map