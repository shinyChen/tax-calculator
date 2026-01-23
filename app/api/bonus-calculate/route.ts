import { NextRequest, NextResponse } from 'next/server';
import { calculateBonusTax } from '@/lib/bonusCalculator';
import { BonusInput } from '@/lib/bonusCalculator';

export async function POST(request: NextRequest) {
  try {
    const input: BonusInput = await request.json();

    // 验证必填字段
    if (input.bonus === undefined || input.bonus === null) {
      return NextResponse.json(
        { error: '缺少必填字段: bonus (年终奖金额)' },
        { status: 400 }
      );
    }

    // 验证年终奖数额
    if (input.bonus < 0) {
      return NextResponse.json(
        { error: '年终奖金额不能为负数' },
        { status: 400 }
      );
    }

    // 执行计算
    const result = calculateBonusTax(input);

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
