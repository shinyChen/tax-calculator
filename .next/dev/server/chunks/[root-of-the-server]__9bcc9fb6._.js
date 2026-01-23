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
"[project]/lib/stockOptionCalculator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * 股票期权单独计税计算器
 *
 * 计算公式：
 * 1. 股票期权所得 = （行权日股票市场价 - 施权价）× 股数
 * 2. 将股票期权所得直接参照年度税率表确定适用税率和速算扣除数
 * 3. 应纳税额 = 股票期权所得 × 税率 - 速算扣除数
 */ __turbopack_context__.s([
    "STOCK_OPTION_TAX_TABLE",
    ()=>STOCK_OPTION_TAX_TABLE,
    "calculateStockOptionTax",
    ()=>calculateStockOptionTax
]);
function calculateStockOptionTax(input) {
    const { grantPrice, marketPrice, shares } = input;
    // 计算股票期权所得
    const optionIncome = (marketPrice - grantPrice) * shares;
    // 如果没有收益，不需要缴税
    if (optionIncome <= 0) {
        return {
            grantPrice,
            marketPrice,
            shares,
            optionIncome,
            taxRate: 0,
            quickDeduction: 0,
            tax: 0,
            netIncome: 0
        };
    }
    // 根据年度所得确定税率和速算扣除数
    const { taxRate, quickDeduction } = getTaxRateAndDeduction(optionIncome);
    // 计算应纳税额
    const tax = optionIncome * taxRate - quickDeduction;
    // 计算税后收入
    const netIncome = optionIncome - tax;
    return {
        grantPrice,
        marketPrice,
        shares,
        optionIncome,
        taxRate,
        quickDeduction,
        tax,
        netIncome
    };
}
/**
 * 根据年度所得获取税率和速算扣除数
 * 参照个人所得税税率表（股票期权单独计税）
 */ function getTaxRateAndDeduction(annualAmount) {
    if (annualAmount <= 0) {
        return {
            taxRate: 0,
            quickDeduction: 0
        };
    }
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
        ] // 超过960000元: 45%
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
const STOCK_OPTION_TAX_TABLE = [
    {
        range: '不超过36,000元',
        taxRate: '3%',
        quickDeduction: '0'
    },
    {
        range: '超过36,000元至144,000元',
        taxRate: '10%',
        quickDeduction: '2,520'
    },
    {
        range: '超过144,000元至300,000元',
        taxRate: '20%',
        quickDeduction: '16,920'
    },
    {
        range: '超过300,000元至420,000元',
        taxRate: '25%',
        quickDeduction: '31,920'
    },
    {
        range: '超过420,000元至660,000元',
        taxRate: '30%',
        quickDeduction: '52,920'
    },
    {
        range: '超过660,000元至960,000元',
        taxRate: '35%',
        quickDeduction: '85,920'
    },
    {
        range: '超过960,000元',
        taxRate: '45%',
        quickDeduction: '181,920'
    }
];
}),
"[project]/app/api/stock-option-calculate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stockOptionCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/stockOptionCalculator.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const input = await request.json();
        // 验证必填字段
        if (input.grantPrice === undefined || input.grantPrice === null) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: grantPrice (施权价)'
            }, {
                status: 400
            });
        }
        if (input.marketPrice === undefined || input.marketPrice === null) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: marketPrice (行权日市场价)'
            }, {
                status: 400
            });
        }
        if (input.shares === undefined || input.shares === null) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: shares (股数)'
            }, {
                status: 400
            });
        }
        // 验证数值有效性
        if (input.grantPrice < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '施权价不能为负数'
            }, {
                status: 400
            });
        }
        if (input.marketPrice < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '行权日市场价不能为负数'
            }, {
                status: 400
            });
        }
        if (input.shares < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '股数不能为负数'
            }, {
                status: 400
            });
        }
        // 执行计算
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stockOptionCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateStockOptionTax"])(input);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__9bcc9fb6._.js.map