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
"[project]/lib/bonusCalculator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * 年终奖单独计税计算器
 *
 * 计算公式：
 * 1. 将年终奖金额除以12，按其商数参照月度税率表确定适用税率和速算扣除数
 * 2. 应纳税额 = 年终奖金额 × 税率 - 速算扣除数
 */ __turbopack_context__.s([
    "BONUS_TAX_TABLE",
    ()=>BONUS_TAX_TABLE,
    "calculateBonusTax",
    ()=>calculateBonusTax
]);
function calculateBonusTax(input) {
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
 */ function getTaxRateAndDeduction(monthlyAmount) {
    if (monthlyAmount <= 0) {
        return {
            taxRate: 0,
            quickDeduction: 0
        };
    }
    // 月度税率表: [上限, 税率, 速算扣除数]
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
        ] // 超过80000元: 45%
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
const BONUS_TAX_TABLE = [
    {
        monthlyRange: '不超过3,000元',
        taxRate: '3%',
        quickDeduction: '0'
    },
    {
        monthlyRange: '超过3,000元至12,000元',
        taxRate: '10%',
        quickDeduction: '210'
    },
    {
        monthlyRange: '超过12,000元至25,000元',
        taxRate: '20%',
        quickDeduction: '1,410'
    },
    {
        monthlyRange: '超过25,000元至35,000元',
        taxRate: '25%',
        quickDeduction: '2,660'
    },
    {
        monthlyRange: '超过35,000元至55,000元',
        taxRate: '30%',
        quickDeduction: '4,410'
    },
    {
        monthlyRange: '超过55,000元至80,000元',
        taxRate: '35%',
        quickDeduction: '7,160'
    },
    {
        monthlyRange: '超过80,000元',
        taxRate: '45%',
        quickDeduction: '15,160'
    }
];
}),
"[project]/app/api/bonus-calculate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bonusCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bonusCalculator.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const input = await request.json();
        // 验证必填字段
        if (input.bonus === undefined || input.bonus === null) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '缺少必填字段: bonus (年终奖金额)'
            }, {
                status: 400
            });
        }
        // 验证年终奖数额
        if (input.bonus < 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: '年终奖金额不能为负数'
            }, {
                status: 400
            });
        }
        // 执行计算
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bonusCalculator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateBonusTax"])(input);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__621388ee._.js.map