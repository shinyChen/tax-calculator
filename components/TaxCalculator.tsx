"use client";

import { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Row,
  Col,
  Statistic,
  Descriptions,
  Typography,
  Space,
  Divider,
  Menu,
} from "antd";
import { DollarOutlined, MoneyCollectOutlined } from "@ant-design/icons";
import { TaxResult } from "@/lib/types";

const { Title, Text } = Typography;

// 将样式对象放在组件外部，避免每次渲染时重新创建
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: '#f0f2f5',
  padding: '20px',
};

const wrapperStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
};

const navCardStyle: React.CSSProperties = {
  marginBottom: '20px',
};

const titleSectionStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '30px',
};

const formCardStyle: React.CSSProperties = {
  marginBottom: '20px',
};

const resultSectionStyle: React.CSSProperties = {
  marginBottom: '24px',
};

const calculationInfoStyle: React.CSSProperties = {
  marginTop: '24px',
};

const navLinksStyle: React.CSSProperties = {
  textAlign: 'center',
};

export default function TaxCalculator() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TaxResult | null>(null);

  const handleSubmit = async (values: any) => {
    setError("");
    setResult(null);
    setLoading(true);

    const input = {
      annualSalary: parseFloat(values.annualSalary) || 0,
      specialDeductions: values.specialDeductions
        ? parseFloat(values.specialDeductions)
        : undefined,
      otherDeductions: values.otherDeductions ? parseFloat(values.otherDeductions) : undefined,
    };

    try {
      const response = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.error || "计算失败,请检查输入");
      }
    } catch (err) {
      setLoading(false);
      setError("网络错误,请稍后重试");
    }
  };

  const formatMoney = (num: number) => "¥" + num.toFixed(2);

  return (
    <div style={containerStyle}>
      <div style={wrapperStyle}>
        {/* 导航菜单 */}
        <Card style={navCardStyle}>
          <Menu mode="horizontal" selectedKeys={["/"]} style={{ border: "none" }}>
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

        {/* 标题 */}
        <div style={titleSectionStyle}>
          <Title level={2}>北京个人所得税计算器</Title>
          <Text type="secondary">2025年度 | 智能计算 | 实时解析</Text>
        </div>

        {/* 输入表单 */}
        <Card style={formCardStyle}>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  label="年税前工资(元)"
                  name="annualSalary"
                  rules={[{ required: true, message: "请输入年税前工资" }]}
                >
                  <Input
                    type="number"
                    placeholder="如: 300000"
                    prefix={<DollarOutlined />}
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="专项附加扣除(元/年)" name="specialDeductions">
                  <Input type="number" placeholder="子女教育等" size="large" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="其他扣除(元/年)" name="otherDeductions">
                  <Input type="number" placeholder="个人养老金等" size="large" />
                </Form.Item>
              </Col>
            </Row>

            {error && (
              <div style={{ marginBottom: "16px" }}>
                <Text type="danger">{error}</Text>
              </div>
            )}

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                size="large"
                block
                icon={<MoneyCollectOutlined />}
              >
                开始计算
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* 计算结果 */}
        {result && (
          <Card>
            <Row gutter={16} style={{ marginBottom: "24px" }}>
              <Col span={8}>
                <Card>
                  <Statistic
                    title="年度税后收入"
                    value={result.netSalary}
                    formatter={(value) => formatMoney(value as number)}
                    valueStyle={{ color: "#3f8600", fontSize: "28px", fontWeight: "bold" }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card>
                  <Statistic
                    title="社保基数"
                    value={result.actualSocialInsuranceBase}
                    formatter={(value) => formatMoney(value as number)}
                    suffix={result.actualSocialInsuranceBase === 35811 ? "(上限)" : ""}
                    valueStyle={{ fontSize: "20px", fontWeight: "bold" }}
                  />
                </Card>
              </Col>
              <Col span={8}>
                <Card>
                  <Statistic
                    title="公积金基数"
                    value={result.actualHousingFundBase}
                    formatter={(value) => formatMoney(value as number)}
                    suffix={result.actualHousingFundBase === 35811 ? "(上限)" : ""}
                    valueStyle={{ fontSize: "20px", fontWeight: "bold" }}
                  />
                </Card>
              </Col>
            </Row>

            <Row gutter={16} style={resultSectionStyle}>
              <Col span={6}>
                <Statistic
                  title="年工资"
                  value={result.annualSalary}
                  formatter={(value) => formatMoney(value as number)}
                  valueStyle={{ fontSize: "18px", fontWeight: "bold" }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="社保公积金"
                  value={result.socialInsurance + result.housingFund}
                  formatter={(value) => formatMoney(value as number)}
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#1890ff" }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="个人所得税"
                  value={result.tax}
                  formatter={(value) => formatMoney(value as number)}
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#cf1322" }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="税负占比"
                  value={((result.tax / result.annualSalary) * 100).toFixed(2)}
                  suffix="%"
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#722ed1" }}
                />
              </Col>
            </Row>

            <Divider orientation="left">社保公积金明细</Divider>
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="养老保险">
                {formatMoney(result.breakdown.pension)}
              </Descriptions.Item>
              <Descriptions.Item label="医疗保险">
                {formatMoney(result.breakdown.medical)}
              </Descriptions.Item>
              <Descriptions.Item label="失业保险">
                {formatMoney(result.breakdown.unemployment)}
              </Descriptions.Item>
              <Descriptions.Item label="公积金">
                {formatMoney(result.breakdown.housingFund)}
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left" style={calculationInfoStyle}>
              计算方式
            </Divider>
            <div style={{ background: "#fafafa", padding: "16px", borderRadius: "8px" }}>
              <Space direction="vertical" size="small">
                <Text>
                  <strong>1. 应纳税所得额</strong> = 年工资 - 社保公积金 - 专项附加扣除 - 其他扣除 -
                  60000
                </Text>
                <Text>
                  <strong>2. 社保公积金</strong> = 养老8% + 医疗2% + 失业0.5% + 公积金12%
                </Text>
                <Text>
                  <strong>3. 个税计算</strong> = 应纳税所得额 × 适用税率 - 速算扣除数
                </Text>
              </Space>
            </div>

            <Divider />
            <div style={navLinksStyle}>
              <Space size="large">
                <a href="/bonus">年终奖计算器 →</a>
                <a href="/stock-option">股票期权计算器 →</a>
                <a href="/offer-compare">Offer比较器 →</a>
              </Space>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
