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
  Collapse,
} from "antd";
import { GiftOutlined, MoneyCollectOutlined } from "@ant-design/icons";
import { BonusResult } from "@/lib/bonusCalculator";

const { Title, Text } = Typography;
const { Panel } = Collapse;

// 样式对象放在组件外部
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

const resultCardStyle: React.CSSProperties = {
  marginBottom: '24px',
};

const resultSectionStyle: React.CSSProperties = {
  marginBottom: '24px',
};

const taxInfoStyle: React.CSSProperties = {
  marginTop: '24px',
};

const navLinksStyle: React.CSSProperties = {
  textAlign: 'center',
};

export default function BonusCalculator() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<BonusResult | null>(null);

  const handleSubmit = async (values: any) => {
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch("/api/bonus-calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bonus: parseFloat(values.bonus) || 0 }),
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
        <Card style={navCardStyle}>
          <Menu mode="horizontal" selectedKeys={["/bonus"]} style={{ border: "none" }}>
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

        <div style={titleSectionStyle}>
          <Title level={2}>年终奖个人所得税计算器</Title>
          <Text type="secondary">单独计税 | 智能计算</Text>
        </div>

        <Card style={formCardStyle}>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="年终奖金额(元)"
              name="bonus"
              rules={[{ required: true, message: "请输入年终奖金额" }]}
            >
              <Input
                type="number"
                placeholder="请输入年终奖金额"
                prefix={<GiftOutlined />}
                size="large"
              />
            </Form.Item>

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

        {result && (
          <Card>
            <Card style={resultCardStyle}>
              <Statistic
                title="税后年终奖"
                value={result.netBonus}
                formatter={(value) => formatMoney(value as number)}
                valueStyle={{ color: "#fff", fontSize: "36px", fontWeight: "bold" }}
              />
            </Card>

            <Row gutter={16} style={resultSectionStyle}>
              <Col span={8}>
                <Statistic
                  title="年终奖金额"
                  value={result.bonus}
                  formatter={(value) => formatMoney(value as number)}
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#1890ff" }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="个人所得税"
                  value={result.tax}
                  formatter={(value) => formatMoney(value as number)}
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#cf1322" }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="税负占比"
                  value={((result.tax / result.bonus) * 100).toFixed(2)}
                  suffix="%"
                  valueStyle={{ fontSize: "18px", fontWeight: "bold", color: "#722ed1" }}
                />
              </Col>
            </Row>

            <Divider orientation="left">计税信息</Divider>
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="年终奖÷12">
                {formatMoney(result.monthlyEquivalent)}
              </Descriptions.Item>
              <Descriptions.Item label="适用税率">{result.taxRate * 100}%</Descriptions.Item>
              <Descriptions.Item label="速算扣除数">
                {formatMoney(result.quickDeduction)}
              </Descriptions.Item>
              <Descriptions.Item label="计税公式">
                {formatMoney(result.bonus)} × {result.taxRate * 100}% -{" "}
                {formatMoney(result.quickDeduction)}
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left" style={taxInfoStyle}>
              计算方式
            </Divider>
            <Collapse ghost>
              <Panel header="详细计算过程" key="1">
                <Space direction="vertical" size="small">
                  <Text>
                    <strong>1. 计税依据</strong> = 年终奖金额 ÷ 12 ={" "}
                    {formatMoney(result.monthlyEquivalent)}
                  </Text>
                  <Text>
                    <strong>2. 适用税率</strong> = {result.taxRate * 100}%
                  </Text>
                  <Text>
                    <strong>3. 速算扣除数</strong> = {formatMoney(result.quickDeduction)}
                  </Text>
                  <Text>
                    <strong>4. 个税</strong> = {formatMoney(result.bonus)} × {result.taxRate * 100}%
                    - {formatMoney(result.quickDeduction)} = {formatMoney(result.tax)}
                  </Text>
                  <Text>
                    <strong>5. 税后年终奖</strong> = {formatMoney(result.bonus)} -{" "}
                    {formatMoney(result.tax)} = {formatMoney(result.netBonus)}
                  </Text>
                </Space>
              </Panel>
            </Collapse>

            <Divider />
            <div style={navLinksStyle}>
              <Space size="large">
                <a href="/">← 返回工资计算器</a>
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
