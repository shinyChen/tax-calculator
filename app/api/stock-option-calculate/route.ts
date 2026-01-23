import { NextRequest, NextResponse } from 'next/server';
import { calculateStockOptionTax } from '@/lib/stockOptionCalculator';
import { StockOptionInput } from '@/lib/stockOptionCalculator';

export async function POST(request: NextRequest) {
  try {
    const input: StockOptionInput = await request.json();

    // 验证必填字段
    if (input.grantPrice === undefined || input.grantPrice === null) {
      return NextResponse.json(
        { error: '缺少必填字段: grantPrice (施权价)' },
        { status: 400 }
      );
    }

    if (input.marketPrice === undefined || input.marketPrice === null) {
      return NextResponse.json(
        { error: '缺少必填字段: marketPrice (行权日市场价)' },
        { status: 400 }
      );
    }

    if (input.shares === undefined || input.shares === null) {
      return NextResponse.json(
        { error: '缺少必填字段: shares (股数)' },
        { status: 400 }
      );
    }

    // 验证数值有效性
    if (input.grantPrice < 0) {
      return NextResponse.json(
        { error: '施权价不能为负数' },
        { status: 400 }
      );
    }

    if (input.marketPrice < 0) {
      return NextResponse.json(
        { error: '行权日市场价不能为负数' },
        { status: 400 }
      );
    }

    if (input.shares < 0) {
      return NextResponse.json(
        { error: '股数不能为负数' },
        { status: 400 }
      );
    }

    // 执行计算
    const result = calculateStockOptionTax(input);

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
