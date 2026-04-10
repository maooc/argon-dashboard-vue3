import React from 'react'
import { Card, Row, Col, Statistic } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined, ShoppingCartOutlined, UserOutlined, DollarOutlined, TeamOutlined } from '@ant-design/icons'

const AnalysisCard: React.FC = () => {
  return (
    <Row gutter={16}>
      <Col xs={24} sm={12} lg={6}>
        <Card className="mb-4">
          <Statistic
            title="Total Traffic"
            value={350897}
            prefix={<TeamOutlined />}
            valueStyle={{ color: '#5e72e4' }}
          />
          <div className="text-muted text-sm mt-2">
            <ArrowUpOutlined className="text-success" /> Since last month
          </div>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card className="mb-4">
          <Statistic
            title="New Users"
            value={2895}
            prefix={<UserOutlined />}
            valueStyle={{ color: '#fb6340' }}
          />
          <div className="text-muted text-sm mt-2">
            <ArrowUpOutlined className="text-success" /> Since last month
          </div>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card className="mb-4">
          <Statistic
            title="Sales"
            value={48276}
            prefix={<DollarOutlined />}
            valueStyle={{ color: '#2dce89' }}
          />
          <div className="text-muted text-sm mt-2">
            <ArrowDownOutlined className="text-danger" /> Since last month
          </div>
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card className="mb-4">
          <Statistic
            title="Performance"
            value={48.76}
            precision={2}
            prefix={<ShoppingCartOutlined />}
            suffix="%"
            valueStyle={{ color: '#11cdef' }}
          />
          <div className="text-muted text-sm mt-2">
            <ArrowUpOutlined className="text-success" /> Since last month
          </div>
        </Card>
      </Col>
    </Row>
  )
}

export default AnalysisCard
