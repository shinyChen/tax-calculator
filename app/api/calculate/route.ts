import { NextRequest, NextResponse } from 'next/server';
import { calculateTax } from '@/lib/taxCalculator';
import { TaxInput } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const input: TaxInput = await request.json();

    // 验证必填字段
    if (!input.annualSalary) {
      return NextResponse.json(
        { error: '缺少必填字段: annualSalary (年工资)' },
        { status: 400 }
      );
    }

    // 验证工资数额
    if (input.annualSalary < 0) {
      return NextResponse.json(
        { error: '年工资不能为负数' },
        { status: 400 }
      );
    }

    // 执行计算
    const result = calculateTax(input);

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '计算失败'
      },
      { status: 400 }
    );
  }
}
