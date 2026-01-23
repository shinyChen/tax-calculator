'use client';

import { useState } from 'react';
import { Card, Form, Input, Button, Row, Col, Statistic, Descriptions, Typography, Space, Divider, Menu, Collapse, Tag } from 'antd';
import { DollarOutlined, GiftOutlined, RiseOutlined, CalculatorOutlined, TeamOutlined } from '@ant-design/icons';
import { OfferResult } from '@/lib/offerCalculator';

const { Title, Text } = Typography;
const { Panel } = Collapse;

interface OfferData {
  id: number;
  name: string;
  annualSalary: string;
  specialDeductions: string;
  otherDeductions: string;
  bonus: string;
  grantPrice: string;
  marketPrice: string;
  shares: string;
  result?: OfferResult;
  loading?: boolean;
  error?: string;
  showDetails?: boolean;
}

export default function OfferComparator() {
  const [offers, setOffers] = useState<OfferData[]>([
    { id: 1, name: 'Offer 1', annualSalary: '', specialDeductions: '', otherDeductions: '', bonus: '', grantPrice: '', marketPrice: '', shares: '' },
    { id: 2, name: 'Offer 2', annualSalary: '', specialDeductions: '', otherDeductions: '', bonus: '', grantPrice: '', marketPrice: '', shares: '' },
    { id: 3, name: 'Offer 3', annualSalary: '', specialDeductions: '', otherDeductions: '', bonus: '', grantPrice: '', marketPrice: '', shares: '' }
  ]);

  const formatMoney = (num: number) => '¥' + num.toFixed(2);

  const handleOfferChange = (id: number, field: keyof OfferData, value: string) => {
    setOffers(prev => prev.map(offer =>
      offer.id === id ? { ...offer, [field]: value, result: undefined, error: undefined } : offer
    ));
  };

  const calculateSingleOffer = async (offer: OfferData): Promise<OfferResult> => {
    const input = {
      annualSalary: parseFloat(offer.annualSalary) || 0,
      specialDeductions: offer.specialDeductions ? parseFloat(offer.specialDeductions) : undefined,
      otherDeductions: offer.otherDeductions ? parseFloat(offer.otherDeductions) : undefined,
      bonus: offer.bonus ? parseFloat(offer.bonus) : undefined,
      stockOption: (offer.grantPrice && offer.marketPrice && offer.shares) ? {
        grantPrice: parseFloat(offer.grantPrice),
        marketPrice: parseFloat(offer.marketPrice),
        shares: parseFloat(offer.shares)
      } : undefined
    };

    const response = await fetch('/api/offer-calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    const data = await response.json();
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || '计算失败');
    }
  };

  const handleCalculate = async (id: number) => {
    const offer = offers.find(o => o.id === id);
    if (!offer || !offer.annualSalary) return;

    setOffers(prev => prev.map(o =>
      o.id === id ? { ...o, loading: true, error: undefined } : o
    ));

    try {
      const result = await calculateSingleOffer(offer);
      setOffers(prev => prev.map(o =>
        o.id === id ? { ...o, loading: false, result } : o
      ));
    } catch (err) {
      setOffers(prev => prev.map(o =>
        o.id === id ? { ...o, loading: false, error: '计算失败，请检查输入' } : o
      ));
    }
  };

  const handleCalculateAll = async () => {
    const validOffers = offers.filter(offer => offer.annualSalary);

    setOffers(prev => prev.map(o =>
      validOffers.find(vo => vo.id === o.id) ? { ...o, loading: true, error: undefined } : o
    ));

    try {
      const results = await Promise.all(
        validOffers.map(offer => calculateSingleOffer(offer))
      );

      setOffers(prev => prev.map(offer => {
        const result = results.find(r => validOffers.findIndex(vo => vo.id === offer.id) !== -1);
        return result ? { ...offer, loading: false, result } : offer;
      }));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5', padding: '20px' }}>
      <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
        <Card style={{ marginBottom: '20px' }}>
          <Menu mode="horizontal" selectedKeys={['/offer-compare']} style={{ border: 'none' }}>
            <Menu.Item key="/">
              <a href="/">工资个税</a>
            </Menu.Item>
            <Menu.Item key="/bonus">
              <a href="/bonus">年终奖</a>
            </Menu.Item>
            <Menu.Item key="/stock-option">
              <a href="/stock-option">股票期权</a>
            </Menu.Item>
            <Menu.Item key="/offer-compare">
              <a href="/offer-compare">Offer比较</a>
            </Menu.Item>
          </Menu>
        </Card>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <Title level={2}>Job Offer 比较器</Title>
          <Text type="secondary">比较整体年包 | 智能计算 | 实时解析</Text>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <Button
            type="primary"
            size="large"
            icon={<CalculatorOutlined />}
            onClick={handleCalculateAll}
          >
            计算全部 Offer
          </Button>
        </div>

        <Row gutter={20}>
          {offers.map((offer) => (
            <Col span={8} key={offer.id}>
              <Card
                title={
                  <Input
                    value={offer.name}
                    onChange={(e) => handleOfferChange(offer.id, 'name', e.target.value)}
                    bordered={false}
                    style={{ fontSize: '18px', fontWeight: 'bold', textAlign: 'center' }}
                  />
                }
                style={{ marginBottom: '20px' }}
              >
                <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                  <div>
                    <Text strong>年税前工资(元) *</Text>
                    <Input
                      type="number"
                      value={offer.annualSalary}
                      onChange={(e) => handleOfferChange(offer.id, 'annualSalary', e.target.value)}
                      placeholder="如: 300000"
                      prefix={<DollarOutlined />}
                    />
                  </div>

                  <div>
                    <Text strong>专项附加扣除(元/年)</Text>
                    <Input
                      type="number"
                      value={offer.specialDeductions}
                      onChange={(e) => handleOfferChange(offer.id, 'specialDeductions', e.target.value)}
                      placeholder="子女教育等"
                    />
                  </div>

                  <div>
                    <Text strong>其他扣除(元/年)</Text>
                    <Input
                      type="number"
                      value={offer.otherDeductions}
                      onChange={(e) => handleOfferChange(offer.id, 'otherDeductions', e.target.value)}
                      placeholder="个人养老金等"
                    />
                  </div>

                  <div>
                    <Text strong>年终奖(元)</Text>
                    <Input
                      type="number"
                      value={offer.bonus}
                      onChange={(e) => handleOfferChange(offer.id, 'bonus', e.target.value)}
                      placeholder="选填"
                      prefix={<GiftOutlined />}
                    />
                  </div>

                  <div>
                    <Text strong>股票期权</Text>
                    <Input.Group compact>
                      <Input
                        type="number"
                        value={offer.grantPrice}
                        onChange={(e) => handleOfferChange(offer.id, 'grantPrice', e.target.value)}
                        placeholder="施权价"
                        style={{ width: '33%' }}
                      />
                      <Input
                        type="number"
                        value={offer.marketPrice}
                        onChange={(e) => handleOfferChange(offer.id, 'marketPrice', e.target.value)}
                        placeholder="市场价"
                        style={{ width: '33%' }}
                      />
                      <Input
                        type="number"
                        value={offer.shares}
                        onChange={(e) => handleOfferChange(offer.id, 'shares', e.target.value)}
                        placeholder="股数"
                        prefix={<RiseOutlined />}
                        style={{ width: '34%' }}
                      />
                    </Input.Group>
                  </div>

                  <Button
                    type="primary"
                    block
                    loading={offer.loading}
                    disabled={!offer.annualSalary}
                    onClick={() => handleCalculate(offer.id)}
                    icon={<CalculatorOutlined />}
                  >
                    计算
                  </Button>

                  {offer.error && (
                    <div style={{ textAlign: 'center' }}>
                      <Tag color="error">{offer.error}</Tag>
                    </div>
                  )}
                </Space>

                {offer.result && (
                  <>
                    <Divider />
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <Card size="small" style={{ background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)' }}>
                        <Statistic
                          title="整体年包（税后）"
                          value={offer.result.totalPackage}
                          formatter={(value) => formatMoney(value as number)}
                          valueStyle={{ color: '#fff', fontSize: '24px', fontWeight: 'bold' }}
                        />
                      </Card>

                      <div>
                        <Text type="secondary">收入明细</Text>
                        <Descriptions size="small" column={1}>
                          <Descriptions.Item label={<span style={{ fontSize: '12px' }}>工资税后</span>}>
                            <Text strong style={{ fontSize: '14px' }}>{formatMoney(offer.result.salaryNetIncome)}</Text>
                          </Descriptions.Item>
                          {offer.result.bonusNetIncome !== undefined && (
                            <Descriptions.Item label={<span style={{ fontSize: '12px' }}>年终奖税后</span>}>
                              <Text strong style={{ fontSize: '14px' }}>{formatMoney(offer.result.bonusNetIncome)}</Text>
                            </Descriptions.Item>
                          )}
                          {offer.result.stockOptionNetIncome !== undefined && (
                            <Descriptions.Item label={<span style={{ fontSize: '12px' }}>股票期权税后</span>}>
                              <Text strong style={{ fontSize: '14px' }}>{formatMoney(offer.result.stockOptionNetIncome)}</Text>
                            </Descriptions.Item>
                          )}
                          <Descriptions.Item label={<span style={{ fontSize: '12px' }}>总个税</span>}>
                            <Text strong style={{ fontSize: '14px', color: '#cf1322' }}>{formatMoney(offer.result.breakdown.totalTax)}</Text>
                          </Descriptions.Item>
                        </Descriptions>
                      </div>

                      <Collapse ghost size="small">
                        <Panel
                          header={<Text strong>查看计算过程</Text>}
                          key="1"
                          extra={offer.showDetails && <Tag color="blue">已展开</Tag>}
                        >
                          {offer.result.details && (
                            <Space direction="vertical" size="small" style={{ fontSize: '12px' }}>
                              <Divider orientation="left" orientationMargin={0}><TeamOutlined /> 工资计算</Divider>
                              <div style={{ background: '#fafafa', padding: '12px', borderRadius: '4px' }}>
                                <Space direction="vertical" size="small">
                                  <Text>• 月工资: {formatMoney(offer.result.details.monthlySalary)}</Text>
                                  <Text>• 养老保险8%: {formatMoney(offer.result.details.salaryBreakdown.pension)}</Text>
                                  <Text>• 医疗保险2%: {formatMoney(offer.result.details.salaryBreakdown.medical)}</Text>
                                  <Text>• 失业保险0.5%: {formatMoney(offer.result.details.salaryBreakdown.unemployment)}</Text>
                                  <Text>• 公积金12%: {formatMoney(offer.result.details.salaryBreakdown.housingFund)}</Text>
                                  <Text strong>• 社保公积金小计: {formatMoney(offer.result.details.socialInsurance + offer.result.details.housingFund)}</Text>
                                  {offer.result.details.specialDeductions !== undefined && offer.result.details.specialDeductions > 0 && (
                                    <Text>• 专项附加扣除: {formatMoney(offer.result.details.specialDeductions)}</Text>
                                  )}
                                  {offer.result.details.otherDeductions !== undefined && offer.result.details.otherDeductions > 0 && (
                                    <Text>• 其他扣除: {formatMoney(offer.result.details.otherDeductions)}</Text>
                                  )}
                                  <Text strong>• 应纳税所得额: {formatMoney(offer.result.details.taxableIncome)}</Text>
                                  <Text strong style={{ color: '#cf1322' }}>• 工资个税: {formatMoney(offer.result.breakdown.salaryTax)}</Text>
                                  <Text strong style={{ color: '#3f8600' }}>• 工资税后: {formatMoney(offer.result.salaryNetIncome)}</Text>
                                </Space>
                              </div>

                              {offer.result.bonusNetIncome !== undefined && (
                                <>
                                  <Divider orientation="left" orientationMargin={0}><GiftOutlined /> 年终奖计算</Divider>
                                  <div style={{ background: '#fafafa', padding: '12px', borderRadius: '4px' }}>
                                    <Space direction="vertical" size="small">
                                      <Text>• 年终奖: {formatMoney(offer.result.bonus!)}</Text>
                                      <Text>• 年终奖÷12: {formatMoney(offer.result.bonus! / 12)}</Text>
                                      <Text strong style={{ color: '#cf1322' }}>• 个税: {formatMoney(offer.result.breakdown.bonusTax!)}</Text>
                                      <Text strong style={{ color: '#3f8600' }}>• 年终奖税后: {formatMoney(offer.result.bonusNetIncome)}</Text>
                                    </Space>
                                  </div>
                                </>
                              )}

                              {offer.result.stockOptionNetIncome !== undefined && (
                                <>
                                  <Divider orientation="left" orientationMargin={0}><RiseOutlined /> 股票期权计算</Divider>
                                  <div style={{ background: '#fafafa', padding: '12px', borderRadius: '4px' }}>
                                    <Space direction="vertical" size="small">
                                      <Text>• 期权所得: {formatMoney(offer.result.stockOptionIncome!)}</Text>
                                      <Text strong style={{ color: '#cf1322' }}>• 个税: {formatMoney(offer.result.breakdown.stockOptionTax!)}</Text>
                                      <Text strong style={{ color: '#3f8600' }}>• 期权税后: {formatMoney(offer.result.stockOptionNetIncome)}</Text>
                                    </Space>
                                  </div>
                                </>
                              )}

                              <Divider orientation="left" orientationMargin={0}>📊 汇总</Divider>
                              <div style={{ background: '#fafafa', padding: '12px', borderRadius: '4px' }}>
                                <Space direction="vertical" size="small">
                                  <Text strong style={{ fontSize: '13px' }}>总税后收入 = {formatMoney(offer.result.totalPackage)}</Text>
                                  <Text>= 工资税后 {formatMoney(offer.result.salaryNetIncome)}</Text>
                                  {offer.result.bonusNetIncome !== undefined && (
                                    <Text>+ 年终奖税后 {formatMoney(offer.result.bonusNetIncome)}</Text>
                                  )}
                                  {offer.result.stockOptionNetIncome !== undefined && (
                                    <Text>+ 期权税后 {formatMoney(offer.result.stockOptionNetIncome)}</Text>
                                  )}
                                  <Text strong style={{ color: '#cf1322' }}>总个税: {formatMoney(offer.result.breakdown.totalTax)}</Text>
                                </Space>
                              </div>
                            </Space>
                          )}
                        </Panel>
                      </Collapse>
                    </Space>
                  </>
                )}
              </Card>
            </Col>
          ))}
        </Row>

        <Divider />
        <div style={{ textAlign: 'center' }}>
          <a href="/">← 返回工资计算器</a>
        </div>
      </div>
    </div>
  );
}
