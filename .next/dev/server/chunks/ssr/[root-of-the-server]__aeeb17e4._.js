module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/components/TaxCalculator.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TaxCalculator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function TaxCalculator() {
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        annualSalary: '',
        specialDeductions: '',
        otherDeductions: ''
    });
    const handleInputChange = (e)=>{
        const { name, value } = e.target;
        setFormData((prev)=>({
                ...prev,
                [name]: value
            }));
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError('');
        setResult(null);
        setLoading(true);
        const input = {
            annualSalary: parseFloat(formData.annualSalary) || 0,
            specialDeductions: parseFloat(formData.specialDeductions) || undefined,
            otherDeductions: parseFloat(formData.otherDeductions) || undefined
        };
        try {
            const response = await fetch('/api/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(input)
            });
            const data = await response.json();
            setLoading(false);
            if (data.success) {
                setResult(data.data);
            } else {
                setError(data.error || '计算失败,请检查输入');
            }
        } catch (err) {
            setLoading(false);
            setError('网络错误,请稍后重试');
        }
    };
    const formatMoney = (num)=>'¥' + num.toFixed(2);
    const displayCalculationProcess = (data)=>{
        const monthlySalary = data.monthlySalary;
        const monthlyPension = data.breakdown.pension / 12;
        const monthlyMedical = data.breakdown.medical / 12;
        const monthlyUnemployment = data.breakdown.unemployment / 12;
        const monthlySocialInsurance = monthlyPension + monthlyMedical + monthlyUnemployment;
        const monthlyHousingFund = data.breakdown.housingFund / 12;
        const annualSocialInsurance = data.socialInsurance;
        const annualHousingFund = data.housingFund;
        const taxableIncome = data.taxableIncome;
        const annualTax = data.tax;
        const annualNetSalary = data.netSalary;
        const monthlyNetSalary = data.monthlyNetSalary;
        const taxRate = (annualTax / data.annualSalary * 100).toFixed(2);
        // 实际使用的缴费基数
        const actualSocialBase = data.actualSocialInsuranceBase;
        const actualHousingFundBase = data.actualHousingFundBase;
        let taxBracketInfo = '';
        if (taxableIncome <= 36000) {
            taxBracketInfo = '不超过36,000元';
        } else if (taxableIncome <= 144000) {
            taxBracketInfo = '超过36,000元至144,000元';
        } else if (taxableIncome <= 300000) {
            taxBracketInfo = '超过144,000元至300,000元';
        } else if (taxableIncome <= 420000) {
            taxBracketInfo = '超过300,000元至420,000元';
        } else if (taxableIncome <= 660000) {
            taxBracketInfo = '超过420,000元至660,000元';
        } else if (taxableIncome <= 960000) {
            taxBracketInfo = '超过660,000元至960,000元';
        } else {
            taxBracketInfo = '超过960,000元';
        }
        let taxRateInfo = '';
        let quickDeduction = 0;
        if (taxableIncome <= 36000) {
            taxRateInfo = '3%';
            quickDeduction = 0;
        } else if (taxableIncome <= 144000) {
            taxRateInfo = '10%';
            quickDeduction = 2520;
        } else if (taxableIncome <= 300000) {
            taxRateInfo = '20%';
            quickDeduction = 16920;
        } else if (taxableIncome <= 420000) {
            taxRateInfo = '25%';
            quickDeduction = 31920;
        } else if (taxableIncome <= 660000) {
            taxRateInfo = '30%';
            quickDeduction = 52920;
        } else if (taxableIncome <= 960000) {
            taxRateInfo = '35%';
            quickDeduction = 85920;
        } else {
            taxRateInfo = '45%';
            quickDeduction = 181920;
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                background: '#f8f9fa',
                padding: '20px',
                borderRadius: '8px',
                marginTop: '20px',
                border: '1px solid #dee2e6'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    style: {
                        marginBottom: '20px',
                        color: '#333'
                    },
                    children: "🔢 详细计算过程"
                }, void 0, false, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 120,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '20px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#764ba2',
                                fontSize: '15px',
                                marginBottom: '10px'
                            },
                            children: "第一步：确定缴费基数"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '1.8',
                                color: '#555',
                                paddingLeft: '15px'
                            },
                            children: [
                                "月工资 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(monthlySalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 125,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 125,
                                    columnNumber: 64
                                }, this),
                                "• 社保缴费基数：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(actualSocialBase),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 126,
                                    columnNumber: 22
                                }, this),
                                actualSocialBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        marginLeft: '8px'
                                    },
                                    children: "(月工资超过上限，使用上限35,811元)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 127,
                                    columnNumber: 44
                                }, this),
                                actualSocialBase === 7162 && monthlySalary < 7162 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        marginLeft: '8px'
                                    },
                                    children: "(月工资低于下限，使用下限7,162元)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 128,
                                    columnNumber: 67
                                }, this),
                                actualSocialBase !== 35811 && actualSocialBase !== 7162 && actualSocialBase === monthlySalary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#228B22',
                                        marginLeft: '8px'
                                    },
                                    children: "(使用月工资作为基数)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 129,
                                    columnNumber: 111
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                "• 公积金缴存基数：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(actualHousingFundBase),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 131,
                                    columnNumber: 23
                                }, this),
                                actualHousingFundBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        marginLeft: '8px'
                                    },
                                    children: "(月工资超过上限，使用上限35,811元)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 132,
                                    columnNumber: 49
                                }, this),
                                actualHousingFundBase === 2540 && monthlySalary < 2540 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        marginLeft: '8px'
                                    },
                                    children: "(月工资低于下限，使用下限2,540元)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 133,
                                    columnNumber: 72
                                }, this),
                                actualHousingFundBase !== 35811 && actualHousingFundBase !== 2540 && actualHousingFundBase === monthlySalary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#228B22',
                                        marginLeft: '8px'
                                    },
                                    children: "(使用月工资作为基数)"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 134,
                                    columnNumber: 126
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '20px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#764ba2',
                                fontSize: '15px',
                                marginBottom: '10px'
                            },
                            children: "第二步：计算月度社保公积金"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '1.8',
                                color: '#555',
                                paddingLeft: '15px'
                            },
                            children: [
                                "养老保险 = ",
                                formatMoney(actualSocialBase),
                                " × 8% = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(monthlyPension),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 141,
                                    columnNumber: 59
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 141,
                                    columnNumber: 107
                                }, this),
                                "医疗保险 = ",
                                formatMoney(actualSocialBase),
                                " × 2% = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(monthlyMedical),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 142,
                                    columnNumber: 59
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 142,
                                    columnNumber: 107
                                }, this),
                                "失业保险 = ",
                                formatMoney(actualSocialBase),
                                " × 0.5% = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(monthlyUnemployment),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 143,
                                    columnNumber: 61
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 143,
                                    columnNumber: 114
                                }, this),
                                "公积金 = ",
                                formatMoney(actualHousingFundBase),
                                " × 12% = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(monthlyHousingFund),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 144,
                                    columnNumber: 64
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 144,
                                    columnNumber: 116
                                }, this),
                                "社保公积金小计 = ",
                                formatMoney(monthlySocialInsurance),
                                " + ",
                                formatMoney(monthlyHousingFund),
                                " = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        formatMoney(monthlySocialInsurance + monthlyHousingFund),
                                        "/月"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 145,
                                    columnNumber: 99
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '20px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#764ba2',
                                fontSize: '15px',
                                marginBottom: '10px'
                            },
                            children: "第三步：计算年度应纳税所得额"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '1.8',
                                color: '#555',
                                paddingLeft: '15px'
                            },
                            children: [
                                "应纳税所得额 = 年工资 - 60,000(起征点) - 年度社保 - 年度公积金 - 专项附加扣除 - 其他扣除",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 152,
                                    columnNumber: 70
                                }, this),
                                "应纳税所得额 = ",
                                formatMoney(data.annualSalary),
                                " - 60,000 - ",
                                formatMoney(annualSocialInsurance),
                                " - ",
                                formatMoney(annualHousingFund),
                                " - ",
                                formatMoney(data.specialDeductions),
                                " - ",
                                formatMoney(data.otherDeductions),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 153,
                                    columnNumber: 215
                                }, this),
                                "应纳税所得额 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(taxableIncome)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 154,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 149,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '20px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#764ba2',
                                fontSize: '15px',
                                marginBottom: '10px'
                            },
                            children: "第四步：计算个人所得税"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '1.8',
                                color: '#555',
                                paddingLeft: '15px'
                            },
                            children: [
                                "应纳税所得额 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(taxableIncome)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 161,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 161,
                                    columnNumber: 67
                                }, this),
                                "查表得出：",
                                taxBracketInfo,
                                "，适用税率 ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: taxRateInfo
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 162,
                                    columnNumber: 40
                                }, this),
                                "，速算扣除数 ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(quickDeduction)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 162,
                                    columnNumber: 77
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 162,
                                    columnNumber: 123
                                }, this),
                                "个人所得税 = ",
                                formatMoney(taxableIncome),
                                " × ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: taxRateInfo
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 163,
                                    columnNumber: 52
                                }, this),
                                " - ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(quickDeduction)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 163,
                                    columnNumber: 85
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 163,
                                    columnNumber: 131
                                }, this),
                                "个人所得税 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(annualTax)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 164,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 158,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginBottom: '20px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#764ba2',
                                fontSize: '15px',
                                marginBottom: '10px'
                            },
                            children: "第五步：计算税后收入"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 169,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '1.8',
                                color: '#555',
                                paddingLeft: '15px'
                            },
                            children: [
                                "年度税后收入 = 年工资 - 年度社保 - 年度公积金 - 个人所得税",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 171,
                                    columnNumber: 48
                                }, this),
                                "年度税后收入 = ",
                                formatMoney(data.annualSalary),
                                " - ",
                                formatMoney(annualSocialInsurance),
                                " - ",
                                formatMoney(annualHousingFund),
                                " - ",
                                formatMoney(annualTax),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 172,
                                    columnNumber: 155
                                }, this),
                                "年度税后收入 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(annualNetSalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 173,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 173,
                                    columnNumber: 69
                                }, this),
                                "月度税后收入 = ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(monthlyNetSalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 174,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 168,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        padding: '15px',
                        background: 'white',
                        borderRadius: '6px',
                        border: '1px solid #e0e0e0'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            style: {
                                color: '#333',
                                fontSize: '14px',
                                marginBottom: '10px'
                            },
                            children: "📊 计算结果汇总"
                        }, void 0, false, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 179,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: '13px',
                                lineHeight: '2',
                                color: '#555'
                            },
                            children: [
                                "• 年工资总额：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(data.annualSalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 181,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 181,
                                    columnNumber: 70
                                }, this),
                                "• 社保基数（月）：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(actualSocialBase)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 182,
                                    columnNumber: 23
                                }, this),
                                actualSocialBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "上限"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 183,
                                    columnNumber: 44
                                }, this),
                                actualSocialBase === 7162 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "下限"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 184,
                                    columnNumber: 43
                                }, this),
                                actualSocialBase === monthlySalary && actualSocialBase !== 35811 && actualSocialBase !== 7162 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#228B22',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "等于月工资"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 185,
                                    columnNumber: 111
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 186,
                                    columnNumber: 13
                                }, this),
                                "• 公积金基数（月）：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(actualHousingFundBase)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 187,
                                    columnNumber: 24
                                }, this),
                                actualHousingFundBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "上限"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 188,
                                    columnNumber: 49
                                }, this),
                                actualHousingFundBase === 2540 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#e65100',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "下限"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 189,
                                    columnNumber: 48
                                }, this),
                                actualHousingFundBase === monthlySalary && actualHousingFundBase !== 35811 && actualHousingFundBase !== 2540 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#228B22',
                                        fontSize: '12px',
                                        marginLeft: '4px'
                                    },
                                    children: "等于月工资"
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 190,
                                    columnNumber: 126
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 191,
                                    columnNumber: 13
                                }, this),
                                "• 社保公积金（年）：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(annualSocialInsurance + annualHousingFund)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 192,
                                    columnNumber: 24
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 192,
                                    columnNumber: 97
                                }, this),
                                "• 个人所得税（年）：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: formatMoney(annualTax)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 193,
                                    columnNumber: 24
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 193,
                                    columnNumber: 65
                                }, this),
                                "• 税负占比：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        taxRate,
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 194,
                                    columnNumber: 20
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 194,
                                    columnNumber: 47
                                }, this),
                                "• 年度税后收入：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: '#764ba2',
                                        fontSize: '16px'
                                    },
                                    children: formatMoney(annualNetSalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 195,
                                    columnNumber: 22
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 195,
                                    columnNumber: 116
                                }, this),
                                "• 月度税后收入：",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: '#764ba2',
                                        fontSize: '16px'
                                    },
                                    children: formatMoney(monthlyNetSalary)
                                }, void 0, false, {
                                    fileName: "[project]/components/TaxCalculator.tsx",
                                    lineNumber: 196,
                                    columnNumber: 22
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TaxCalculator.tsx",
                            lineNumber: 180,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TaxCalculator.tsx",
                    lineNumber: 178,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/TaxCalculator.tsx",
            lineNumber: 119,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            minHeight: '100vh',
            padding: '20px'
        },
        className: "jsx-6dce008eb5a5cdd8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    maxWidth: '900px',
                    margin: '0 auto',
                    background: 'white',
                    borderRadius: '16px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                    overflow: 'hidden'
                },
                className: "jsx-6dce008eb5a5cdd8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            padding: '30px',
                            textAlign: 'center'
                        },
                        className: "jsx-6dce008eb5a5cdd8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                style: {
                                    fontSize: '32px',
                                    marginBottom: '10px'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: "北京个人所得税计算器"
                            }, void 0, false, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    opacity: 0.9,
                                    fontSize: '14px'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: "2025年度 | 按年计算 | 累计预扣法"
                            }, void 0, false, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TaxCalculator.tsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            padding: '30px'
                        },
                        className: "jsx-6dce008eb5a5cdd8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "jsx-6dce008eb5a5cdd8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            marginBottom: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                style: {
                                                    display: 'block',
                                                    marginBottom: '8px',
                                                    fontWeight: '500',
                                                    color: '#333',
                                                    fontSize: '14px'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "年税前工资(元) *"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 231,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                name: "annualSalary",
                                                value: formData.annualSalary,
                                                onChange: handleInputChange,
                                                placeholder: "请输入年税前工资，如：300000",
                                                required: true,
                                                style: {
                                                    width: '100%',
                                                    padding: '14px',
                                                    border: '2px solid #e0e0e0',
                                                    borderRadius: '8px',
                                                    fontSize: '16px',
                                                    transition: 'all 0.3s'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 240,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 230,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(2, 1fr)',
                                            gap: '15px',
                                            marginBottom: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-6dce008eb5a5cdd8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    style: {
                                                        display: 'block',
                                                        marginBottom: '8px',
                                                        fontWeight: '500',
                                                        color: '#333',
                                                        fontSize: '14px'
                                                    },
                                                    className: "jsx-6dce008eb5a5cdd8",
                                                    children: "专项附加扣除(元/年)"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                    lineNumber: 260,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "number",
                                                    name: "specialDeductions",
                                                    value: formData.specialDeductions,
                                                    onChange: handleInputChange,
                                                    placeholder: "子女教育、赡养老人等",
                                                    style: {
                                                        width: '100%',
                                                        padding: '14px',
                                                        border: '2px solid #e0e0e0',
                                                        borderRadius: '8px',
                                                        fontSize: '16px'
                                                    },
                                                    className: "jsx-6dce008eb5a5cdd8"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                    lineNumber: 269,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TaxCalculator.tsx",
                                            lineNumber: 259,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 258,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            marginBottom: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                style: {
                                                    display: 'block',
                                                    marginBottom: '8px',
                                                    fontWeight: '500',
                                                    color: '#333',
                                                    fontSize: '14px'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "其他扣除(元/年)"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 287,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                name: "otherDeductions",
                                                value: formData.otherDeductions,
                                                onChange: handleInputChange,
                                                placeholder: "个人养老金、商业健康险等",
                                                style: {
                                                    width: '100%',
                                                    padding: '14px',
                                                    border: '2px solid #e0e0e0',
                                                    borderRadius: '8px',
                                                    fontSize: '16px'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 296,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 286,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        style: {
                                            width: '100%',
                                            padding: '14px',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontSize: '16px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s',
                                            marginTop: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "开始计算"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 312,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: '#fff3cd',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    marginTop: '20px',
                                    fontSize: '13px',
                                    color: '#856404',
                                    lineHeight: '1.6'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "💡 计算说明："
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 341,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 341,
                                        columnNumber: 38
                                    }, this),
                                    "• 采用累计预扣法，按年度计算个人所得税",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 342,
                                        columnNumber: 33
                                    }, this),
                                    "• 起征点60,000元/年（5,000元/月）",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 343,
                                        columnNumber: 37
                                    }, this),
                                    "• 适用7级超额累进税率（3%-45%）",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 344,
                                        columnNumber: 33
                                    }, this),
                                    "• 社保公积金按照北京2025年标准自动计算",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 345,
                                        columnNumber: 35
                                    }, this),
                                    "• ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "社保缴费基数上下限：7,162-35,811元"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 346,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 346,
                                        columnNumber: 55
                                    }, this),
                                    "• ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "公积金缴存基数上下限：2,540-35,811元"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 347,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 347,
                                        columnNumber: 56
                                    }, this),
                                    "• 缴费基数会根据月工资自动确定（超过上限用上限，低于下限用下限）"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 332,
                                columnNumber: 11
                            }, this),
                            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    textAlign: 'center',
                                    padding: '20px'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            border: '3px solid #f3f3f3',
                                            borderTop: '3px solid #764ba2',
                                            borderRadius: '50%',
                                            width: '40px',
                                            height: '40px',
                                            animation: 'spin 1s linear infinite',
                                            margin: '0 auto'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 353,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            marginTop: '10px',
                                            color: '#666'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "正在计算..."
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 362,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 352,
                                columnNumber: 13
                            }, this),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: '#fee',
                                    color: '#c33',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    marginTop: '15px'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 367,
                                columnNumber: 13
                            }, this),
                            result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginTop: '30px',
                                    padding: '25px',
                                    background: '#f8f9fa',
                                    borderRadius: '12px',
                                    animation: 'slideIn 0.3s ease-out'
                                },
                                className: "jsx-6dce008eb5a5cdd8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            fontSize: '20px',
                                            fontWeight: '600',
                                            color: '#333',
                                            marginBottom: '20px',
                                            textAlign: 'center'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: "计算结果"
                                    }, void 0, false, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 386,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(3, 1fr)',
                                            gap: '15px',
                                            marginBottom: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center',
                                                    gridColumn: 'span 3',
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    color: 'white'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: 'rgba(255,255,255,0.9)',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "年度税后收入"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 400,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '32px',
                                                            fontWeight: '600',
                                                            color: 'white'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.netSalary)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 391,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "年工资总额"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 405,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.annualSalary)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 406,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 404,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "社保公积金"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 410,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.socialInsurance + result.housingFund)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 411,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 409,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "个人所得税"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 415,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.tax)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 416,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 414,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "月度税后收入"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 420,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.monthlyNetSalary)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 421,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 419,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "应纳税所得额"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 425,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.taxableIncome)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 426,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 424,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    background: 'white',
                                                    padding: '15px',
                                                    borderRadius: '8px',
                                                    textAlign: 'center'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            color: '#666',
                                                            marginBottom: '5px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "税负占比"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 430,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '20px',
                                                            fontWeight: '600',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            (result.tax / result.annualSalary * 100).toFixed(2),
                                                            "%"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 431,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 429,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 390,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            background: 'white',
                                            padding: '20px',
                                            borderRadius: '8px',
                                            marginTop: '15px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                style: {
                                                    fontSize: '16px',
                                                    marginBottom: '15px',
                                                    color: '#333'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "社保公积金明细"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 436,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "养老保险（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 439,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.breakdown.pension)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 440,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 438,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "医疗保险（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 444,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.breakdown.medical)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 445,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 443,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "失业保险（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 449,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.breakdown.unemployment)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 450,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 448,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "公积金（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 454,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.breakdown.housingFund)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 455,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 453,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "实际社保基数（月）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 459,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            formatMoney(result.actualSocialInsuranceBase),
                                                            result.actualSocialInsuranceBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#e65100',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(上限)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 462,
                                                                columnNumber: 68
                                                            }, this),
                                                            result.actualSocialInsuranceBase === 7162 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#e65100',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(下限)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 463,
                                                                columnNumber: 67
                                                            }, this),
                                                            result.actualSocialInsuranceBase === result.monthlySalary && result.actualSocialInsuranceBase !== 35811 && result.actualSocialInsuranceBase !== 7162 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#228B22',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(等于月工资)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 464,
                                                                columnNumber: 174
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 460,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 458,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "实际公积金基数（月）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 469,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            formatMoney(result.actualHousingFundBase),
                                                            result.actualHousingFundBase === 35811 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#e65100',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(上限)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 472,
                                                                columnNumber: 64
                                                            }, this),
                                                            result.actualHousingFundBase === 2540 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#e65100',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(下限)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 473,
                                                                columnNumber: 63
                                                            }, this),
                                                            result.actualHousingFundBase === result.monthlySalary && result.actualHousingFundBase !== 35811 && result.actualHousingFundBase !== 2540 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    color: '#228B22',
                                                                    fontSize: '11px',
                                                                    marginLeft: '4px'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "(等于月工资)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 474,
                                                                columnNumber: 162
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 470,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 468,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0',
                                                    borderBottom: '1px solid #f0f0f0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "社保合计（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 479,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.socialInsurance)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 480,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 478,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    padding: '10px 0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            color: '#666'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "公积金合计（年）"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 484,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontWeight: '500',
                                                            color: '#333'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: formatMoney(result.housingFund)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 485,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 483,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 435,
                                        columnNumber: 15
                                    }, this),
                                    displayCalculationProcess(result),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            background: '#f8f9fa',
                                            padding: '20px',
                                            borderRadius: '8px',
                                            marginTop: '20px',
                                            border: '1px solid #dee2e6'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                style: {
                                                    marginBottom: '15px',
                                                    color: '#333'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "📐 个税计算公式说明"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 498,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    marginBottom: '15px'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        style: {
                                                            color: '#764ba2',
                                                            fontSize: '14px',
                                                            marginBottom: '8px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "计算步骤"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 501,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '12px',
                                                            lineHeight: '1.8',
                                                            color: '#555'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "第1步："
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 503,
                                                                columnNumber: 21
                                                            }, this),
                                                            "计算月度社保公积金个人缴费部分",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6dce008eb5a5cdd8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 503,
                                                                columnNumber: 57
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "第2步："
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 504,
                                                                columnNumber: 21
                                                            }, this),
                                                            "计算年度应纳税所得额",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6dce008eb5a5cdd8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 504,
                                                                columnNumber: 52
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "第3步："
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 505,
                                                                columnNumber: 21
                                                            }, this),
                                                            "根据应纳税所得额查找适用税率和速算扣除数",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6dce008eb5a5cdd8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 505,
                                                                columnNumber: 62
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "第4步："
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 506,
                                                                columnNumber: 21
                                                            }, this),
                                                            "计算年度个人所得税和税后收入"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 502,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 500,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    marginBottom: '15px',
                                                    padding: '15px',
                                                    background: 'white',
                                                    borderRadius: '6px',
                                                    border: '1px solid #e0e0e0'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        style: {
                                                            color: '#764ba2',
                                                            fontSize: '14px',
                                                            marginBottom: '8px'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "核心公式"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 511,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '13px',
                                                            lineHeight: '2',
                                                            color: '#333',
                                                            fontFamily: 'Courier New, monospace'
                                                        },
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "应纳税所得额"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 513,
                                                                columnNumber: 21
                                                            }, this),
                                                            " = 年工资 - 60,000 - 社保 - 公积金 - 专项附加扣除 - 其他扣除",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6dce008eb5a5cdd8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 513,
                                                                columnNumber: 86
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "个人所得税"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 514,
                                                                columnNumber: 21
                                                            }, this),
                                                            " = 应纳税所得额 × 税率 - 速算扣除数",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6dce008eb5a5cdd8"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 514,
                                                                columnNumber: 65
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: "税后收入"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 515,
                                                                columnNumber: 21
                                                            }, this),
                                                            " = 年工资 - 社保 - 公积金 - 个人所得税"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 512,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 510,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    padding: '12px',
                                                    background: '#fff3e0',
                                                    borderRadius: '6px',
                                                    fontSize: '12px',
                                                    color: '#e65100',
                                                    lineHeight: '1.6'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: "⚠️ 重要提示："
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 520,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                        className: "jsx-6dce008eb5a5cdd8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 520,
                                                        columnNumber: 44
                                                    }, this),
                                                    "• 中国个人所得税采用累计预扣法，按年度综合所得计算",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                        className: "jsx-6dce008eb5a5cdd8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 521,
                                                        columnNumber: 45
                                                    }, this),
                                                    "• 起征点为60,000元/年（5,000元/月）",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                        className: "jsx-6dce008eb5a5cdd8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 522,
                                                        columnNumber: 44
                                                    }, this),
                                                    "• 适用7级超额累进税率，税率从3%到45%",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                        className: "jsx-6dce008eb5a5cdd8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 523,
                                                        columnNumber: 41
                                                    }, this),
                                                    "• 本计算器按照北京2025年社保公积金标准计算"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 519,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 491,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            background: 'white',
                                            padding: '20px',
                                            borderRadius: '8px',
                                            marginTop: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                style: {
                                                    fontSize: '16px',
                                                    marginBottom: '15px',
                                                    color: '#333'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "📊 个人所得税税率表（7级超额累进）"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 534,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                style: {
                                                    width: '100%',
                                                    borderCollapse: 'collapse'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            className: "jsx-6dce008eb5a5cdd8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    style: {
                                                                        padding: '12px',
                                                                        textAlign: 'left',
                                                                        borderBottom: '2px solid #667eea',
                                                                        background: '#f8f9fa',
                                                                        fontWeight: '600',
                                                                        color: '#333',
                                                                        fontSize: '14px'
                                                                    },
                                                                    className: "jsx-6dce008eb5a5cdd8",
                                                                    children: "级数"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                                    lineNumber: 538,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    style: {
                                                                        padding: '12px',
                                                                        textAlign: 'left',
                                                                        borderBottom: '2px solid #667eea',
                                                                        background: '#f8f9fa',
                                                                        fontWeight: '600',
                                                                        color: '#333',
                                                                        fontSize: '14px'
                                                                    },
                                                                    className: "jsx-6dce008eb5a5cdd8",
                                                                    children: "应纳税所得额"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                                    lineNumber: 539,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    style: {
                                                                        padding: '12px',
                                                                        textAlign: 'left',
                                                                        borderBottom: '2px solid #667eea',
                                                                        background: '#f8f9fa',
                                                                        fontWeight: '600',
                                                                        color: '#333',
                                                                        fontSize: '14px'
                                                                    },
                                                                    className: "jsx-6dce008eb5a5cdd8",
                                                                    children: "税率"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                                    lineNumber: 540,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    style: {
                                                                        padding: '12px',
                                                                        textAlign: 'left',
                                                                        borderBottom: '2px solid #667eea',
                                                                        background: '#f8f9fa',
                                                                        fontWeight: '600',
                                                                        color: '#333',
                                                                        fontSize: '14px'
                                                                    },
                                                                    className: "jsx-6dce008eb5a5cdd8",
                                                                    children: "速算扣除数"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/TaxCalculator.tsx",
                                                                    lineNumber: 541,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/TaxCalculator.tsx",
                                                            lineNumber: 537,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 536,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                        className: "jsx-6dce008eb5a5cdd8",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "1"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 546,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "不超过36,000元"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 547,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "3%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 548,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 549,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 545,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0',
                                                                    background: '#f8f9fa'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "2"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 552,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过36,000元至144,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 553,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "10%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 554,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "2,520"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 555,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 551,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 558,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过144,000元至300,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 559,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "20%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 560,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "16,920"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 561,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 557,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0',
                                                                    background: '#f8f9fa'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 564,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过300,000元至420,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 565,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "25%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 566,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "31,920"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 567,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 563,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 570,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过420,000元至660,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 571,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "30%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 572,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "52,920"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 573,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 569,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: '1px solid #f0f0f0',
                                                                    background: '#f8f9fa'
                                                                },
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "6"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 576,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过660,000元至960,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 577,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "35%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 578,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "85,920"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 579,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 575,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: "jsx-6dce008eb5a5cdd8",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "7"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 582,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "超过960,000元的部分"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 583,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "45%"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 584,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        style: {
                                                                            padding: '12px',
                                                                            fontSize: '13px',
                                                                            color: '#666'
                                                                        },
                                                                        className: "jsx-6dce008eb5a5cdd8",
                                                                        children: "181,920"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                                        lineNumber: 585,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                                lineNumber: 581,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/TaxCalculator.tsx",
                                                        lineNumber: 544,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 535,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 528,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            textAlign: 'center',
                                            marginTop: '20px',
                                            padding: '20px'
                                        },
                                        className: "jsx-6dce008eb5a5cdd8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/bonus",
                                                style: {
                                                    color: '#764ba2',
                                                    textDecoration: 'none',
                                                    fontWeight: '500',
                                                    marginRight: '20px'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "前往年终奖计算器 →"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 592,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/stock-option",
                                                style: {
                                                    color: '#764ba2',
                                                    textDecoration: 'none',
                                                    fontWeight: '500'
                                                },
                                                className: "jsx-6dce008eb5a5cdd8",
                                                children: "前往股票期权计算器 →"
                                            }, void 0, false, {
                                                fileName: "[project]/components/TaxCalculator.tsx",
                                                lineNumber: 595,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/TaxCalculator.tsx",
                                        lineNumber: 591,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/TaxCalculator.tsx",
                                lineNumber: 379,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TaxCalculator.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TaxCalculator.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "6dce008eb5a5cdd8",
                children: "@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes slideIn{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/TaxCalculator.tsx",
        lineNumber: 204,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__aeeb17e4._.js.map