import { NextRequest, NextResponse } from "next/server";
import { calculateOffer } from "@/lib/offerCalculator";

export async function POST(request: NextRequest) {
  try {
    const input = await request.json();

    // 验证必填字段
    if (input.annualSalary === undefined || input.annualSalary === null) {
      return NextResponse.json(
        { error: "缺少必填字段: annualSalary (年税前工资)" },
        { status: 400 }
      );
    }

    // 执行计算
    const result = calculateOffer(input);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "计算失败",
      },
      { status: 400 }
    );
  }
}
