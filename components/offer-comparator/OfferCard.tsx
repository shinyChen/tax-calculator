import {
  Card,
  Input,
  Button,
  Statistic,
  Descriptions,
  Typography,
  Space,
  Divider,
  Collapse,
  Tag,
} from "antd";
import {
  DollarOutlined,
  GiftOutlined,
  RiseOutlined,
  CalculatorOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { OfferResult } from "@/lib/offerCalculator";
import { formatMoney } from "./utils";

const { Text } = Typography;
const { Panel } = Collapse;

export interface OfferCardProps {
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
  onNameChange: (value: string) => void;
  onFieldChange: (field: string, value: string) => void;
  onCalculate: () => void;
}

export function OfferCard({
  id,
  name,
  annualSalary,
  specialDeductions,
  otherDeductions,
  bonus,
  grantPrice,
  marketPrice,
  shares,
  result,
  loading,
  error,
  onNameChange,
  onFieldChange,
  onCalculate,
}: OfferCardProps) {
  return (
    <Card
      title={
        <Input
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          bordered={false}
          style={{ fontSize: "18px", fontWeight: "bold", textAlign: "center" }}
        />
      }
      style={{ marginBottom: "20px" }}
    >
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <div>
          <Text strong>年税前工资(元) *</Text>
          <Input
            type="number"
            value={annualSalary}
            onChange={(e) => onFieldChange("annualSalary", e.target.value)}
            placeholder="如: 300000"
            prefix={<DollarOutlined />}
          />
        </div>

        <div>
          <Text strong>专项附加扣除(元/年)</Text>
          <Input
            type="number"
            value={specialDeductions}
            onChange={(e) => onFieldChange("specialDeductions", e.target.value)}
            placeholder="子女教育等"
          />
        </div>

        <div>
          <Text strong>其他扣除(元/年)</Text>
          <Input
            type="number"
            value={otherDeductions}
            onChange={(e) => onFieldChange("otherDeductions", e.target.value)}
            placeholder="个人养老金等"
          />
        </div>

        <div>
          <Text strong>年终奖(元)</Text>
          <Input
            type="number"
            value={bonus}
            onChange={(e) => onFieldChange("bonus", e.target.value)}
            placeholder="选填"
            prefix={<GiftOutlined />}
          />
        </div>

        <div>
          <Text strong>股票期权</Text>
          <Input.Group compact>
            <Input
              type="number"
              value={grantPrice}
              onChange={(e) => onFieldChange("grantPrice", e.target.value)}
              placeholder="施权价"
              style={{ width: "33%" }}
            />
            <Input
              type="number"
              value={marketPrice}
              onChange={(e) => onFieldChange("marketPrice", e.target.value)}
              placeholder="市场价"
              style={{ width: "33%" }}
            />
            <Input
              type="number"
              value={shares}
              onChange={(e) => onFieldChange("shares", e.target.value)}
              placeholder="股数"
              prefix={<RiseOutlined />}
              style={{ width: "34%" }}
            />
          </Input.Group>
        </div>

        <Button
          type="primary"
          block
          loading={loading}
          disabled={!annualSalary}
          onClick={onCalculate}
          icon={<CalculatorOutlined />}
        >
          计算
        </Button>

        {error && (
          <div style={{ textAlign: "center" }}>
            <Tag color="error">{error}</Tag>
          </div>
        )}
      </Space>

      {result && <OfferResultView result={result} />}
    </Card>
  );
}

interface OfferResultViewProps {
  result: OfferResult;
}

function OfferResultView({ result }: OfferResultViewProps) {
  return (
    <>
      <Divider />
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <Card
          size="small"
          style={{ background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)" }}
        >
          <Statistic
            title="整体年包（税后）"
            value={result.totalPackage}
            formatter={(value) => formatMoney(value as number)}
            valueStyle={{ color: "#fff", fontSize: "24px", fontWeight: "bold" }}
          />
        </Card>

        <div>
          <Text type="secondary">收入明细</Text>
          <Descriptions size="small" column={1}>
            <Descriptions.Item label={<span style={{ fontSize: "12px" }}>工资税后</span>}>
              <Text strong style={{ fontSize: "14px" }}>
                {formatMoney(result.salaryNetIncome)}
              </Text>
            </Descriptions.Item>
            {result.bonusNetIncome !== undefined && (
              <Descriptions.Item label={<span style={{ fontSize: "12px" }}>年终奖税后</span>}>
                <Text strong style={{ fontSize: "14px" }}>
                  {formatMoney(result.bonusNetIncome)}
                </Text>
              </Descriptions.Item>
            )}
            {result.stockOptionNetIncome !== undefined && (
              <Descriptions.Item label={<span style={{ fontSize: "12px" }}>股票期权税后</span>}>
                <Text strong style={{ fontSize: "14px" }}>
                  {formatMoney(result.stockOptionNetIncome)}
                </Text>
              </Descriptions.Item>
            )}
            <Descriptions.Item label={<span style={{ fontSize: "12px" }}>总个税</span>}>
              <Text strong style={{ fontSize: "14px", color: "#cf1322" }}>
                {formatMoney(result.breakdown.totalTax)}
              </Text>
            </Descriptions.Item>
          </Descriptions>
        </div>

        <Collapse ghost size="small">
          <Panel header={<Text strong>查看计算过程</Text>} key="1">
            {result.details && <CalculationDetails result={result} />}
          </Panel>
        </Collapse>
      </Space>
    </>
  );
}

function CalculationDetails({ result }: OfferResultViewProps) {
  return (
    <Space direction="vertical" size="small" style={{ fontSize: "12px" }}>
      <Divider orientation="left" orientationMargin={0}>
        <TeamOutlined /> 工资计算
      </Divider>
      <div style={{ background: "#fafafa", padding: "12px", borderRadius: "4px" }}>
        <Space direction="vertical" size="small">
          <Text>• 月工资: {formatMoney(result.details.monthlySalary)}</Text>
          <Text>• 养老保险8%: {formatMoney(result.details.salaryBreakdown.pension)}</Text>
          <Text>• 医疗保险2%: {formatMoney(result.details.salaryBreakdown.medical)}</Text>
          <Text>• 失业保险0.5%: {formatMoney(result.details.salaryBreakdown.unemployment)}</Text>
          <Text>• 公积金12%: {formatMoney(result.details.salaryBreakdown.housingFund)}</Text>
          <Text strong>
            • 社保公积金小计:{" "}
            {formatMoney(result.details.socialInsurance + result.details.housingFund)}
          </Text>
          {result.details.specialDeductions !== undefined &&
            result.details.specialDeductions > 0 && (
              <Text>• 专项附加扣除: {formatMoney(result.details.specialDeductions)}</Text>
            )}
          {result.details.otherDeductions !== undefined && result.details.otherDeductions > 0 && (
            <Text>• 其他扣除: {formatMoney(result.details.otherDeductions)}</Text>
          )}
          <Text strong>• 应纳税所得额: {formatMoney(result.details.taxableIncome)}</Text>
          <Text strong style={{ color: "#cf1322" }}>
            • 工资个税: {formatMoney(result.breakdown.salaryTax)}
          </Text>
          <Text strong style={{ color: "#3f8600" }}>
            • 工资税后: {formatMoney(result.salaryNetIncome)}
          </Text>
        </Space>
      </div>

      {result.bonusNetIncome !== undefined && (
        <>
          <Divider orientation="left" orientationMargin={0}>
            <GiftOutlined /> 年终奖计算
          </Divider>
          <div style={{ background: "#fafafa", padding: "12px", borderRadius: "4px" }}>
            <Space direction="vertical" size="small">
              <Text>• 年终奖: {formatMoney(result.bonus!)}</Text>
              <Text>• 年终奖÷12: {formatMoney(result.bonus! / 12)}</Text>
              <Text strong style={{ color: "#cf1322" }}>
                • 个税: {formatMoney(result.breakdown.bonusTax!)}
              </Text>
              <Text strong style={{ color: "#3f8600" }}>
                • 年终奖税后: {formatMoney(result.bonusNetIncome)}
              </Text>
            </Space>
          </div>
        </>
      )}

      {result.stockOptionNetIncome !== undefined && (
        <>
          <Divider orientation="left" orientationMargin={0}>
            <RiseOutlined /> 股票期权计算
          </Divider>
          <div style={{ background: "#fafafa", padding: "12px", borderRadius: "4px" }}>
            <Space direction="vertical" size="small">
              <Text>• 期权所得: {formatMoney(result.stockOptionIncome!)}</Text>
              <Text strong style={{ color: "#cf1322" }}>
                • 个税: {formatMoney(result.breakdown.stockOptionTax!)}
              </Text>
              <Text strong style={{ color: "#3f8600" }}>
                • 期权税后: {formatMoney(result.stockOptionNetIncome)}
              </Text>
            </Space>
          </div>
        </>
      )}

      <Divider orientation="left" orientationMargin={0}>
        📊 汇总
      </Divider>
      <div style={{ background: "#fafafa", padding: "12px", borderRadius: "4px" }}>
        <Space direction="vertical" size="small">
          <Text strong style={{ fontSize: "13px" }}>
            总税后收入 = {formatMoney(result.totalPackage)}
          </Text>
          <Text>= 工资税后 {formatMoney(result.salaryNetIncome)}</Text>
          {result.bonusNetIncome !== undefined && (
            <Text>+ 年终奖税后 {formatMoney(result.bonusNetIncome)}</Text>
          )}
          {result.stockOptionNetIncome !== undefined && (
            <Text>+ 期权税后 {formatMoney(result.stockOptionNetIncome)}</Text>
          )}
          <Text strong style={{ color: "#cf1322" }}>
            总个税: {formatMoney(result.breakdown.totalTax)}
          </Text>
        </Space>
      </div>
    </Space>
  );
}
