import express from "express";
import cors from "cors";
import path from "path";
import { calculateTax } from "./services/taxCalculator";
import { calculateBonusTax } from "./services/bonusCalculator";
import { TaxInput } from "./types";
import { BonusInput } from "./services/bonusCalculator";

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API路由

// 计算年终奖个人所得税
app.post("/api/bonus-calculate", (req, res) => {
  try {
    const input: BonusInput = req.body;

    // 验证必填字段
    if (input.bonus === undefined || input.bonus === null) {
      return res.status(400).json({
        error: "缺少必填字段: bonus (年终奖金额)",
      });
    }

    // 验证年终奖数额
    if (input.bonus < 0) {
      return res.status(400).json({
        error: "年终奖金额不能为负数",
      });
    }

    // 执行计算
    const result = calculateBonusTax(input);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "计算失败",
    });
  }
});

// 计算年度工资个人所得税
app.post("/api/calculate", (req, res) => {
  try {
    const input: TaxInput = req.body;

    // 验证必填字段
    if (!input.annualSalary) {
      return res.status(400).json({
        error: "缺少必填字段: annualSalary (年工资)",
      });
    }

    // 验证工资数额
    if (input.annualSalary < 0) {
      return res.status(400).json({
        error: "年工资不能为负数",
      });
    }

    // 执行计算
    const result = calculateTax(input);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "计算失败",
    });
  }
});

// 健康检查
app.get("/health", (req, res) => {
  res.json({ status: "ok", city: "北京", year: "2025" });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务运行在 http://localhost:${PORT}`);
  console.log(`📊 北京个人所得税计算器(2025年度)已准备就绪`);
});
