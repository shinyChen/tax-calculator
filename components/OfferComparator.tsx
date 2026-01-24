"use client";

import { Card, Row, Col, Button, Typography, Menu, Divider } from "antd";
import { CalculatorOutlined } from "@ant-design/icons";
import { useOfferCalculator } from "./offer-comparator/useOfferCalculator";
import { OfferCard } from "./offer-comparator/OfferCard";
import styles from "./OfferComparator.module.less";

const { Title, Text } = Typography;

export default function OfferComparator() {
  const { offers, handleOfferChange, handleCalculate, handleCalculateAll } = useOfferCalculator();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <Card className={styles.navCard}>
          <Menu mode="horizontal" selectedKeys={["/offer-compare"]} style={{ border: "none" }}>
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

        <div className={styles.titleSection}>
          <Title level={2}>Job Offer 比较器</Title>
          <Text type="secondary">比较整体年包 | 智能计算 | 实时解析</Text>
        </div>

        <div className={styles.actionSection}>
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
              <OfferCard
                id={offer.id}
                name={offer.name}
                annualSalary={offer.annualSalary}
                specialDeductions={offer.specialDeductions}
                otherDeductions={offer.otherDeductions}
                bonus={offer.bonus}
                grantPrice={offer.grantPrice}
                marketPrice={offer.marketPrice}
                shares={offer.shares}
                result={offer.result}
                loading={offer.loading}
                error={offer.error}
                onNameChange={(value) => handleOfferChange(offer.id, "name", value)}
                onFieldChange={(field, value) => handleOfferChange(offer.id, field as any, value)}
                onCalculate={() => handleCalculate(offer.id)}
              />
            </Col>
          ))}
        </Row>

        <Divider />
        <div className={styles.footerLink}>
          <a href="/">← 返回工资计算器</a>
        </div>
      </div>
    </div>
  );
}
