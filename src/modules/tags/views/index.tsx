import React from 'react'
import { Row, Col, Card, Tag, Button } from 'antd'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'

const Tags: React.FC = () => {
  return (
    <div className="tags-page">
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Basic Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Tag color="default">Default</Tag>
              <Tag color="blue">Primary</Tag>
              <Tag color="success">Success</Tag>
              <Tag color="processing">Info</Tag>
              <Tag color="warning">Warning</Tag>
              <Tag color="error">Danger</Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Bordered Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              {['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple'].map((color) => (
                <Tag key={color} color={color} bordered={false}>
                  {color.charAt(0).toUpperCase() + color.slice(1)}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Status Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Tag color="success">Success</Tag>
              <Tag color="processing">Processing</Tag>
              <Tag color="error">Error</Tag>
              <Tag color="warning">Warning</Tag>
              <Tag color="default">Default</Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Closable Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Tag color="blue" closable>
                Tag 1
              </Tag>
              <Tag color="success" closable>
                Tag 2
              </Tag>
              <Tag color="error" closable>
                Tag 3
              </Tag>
              <Tag
                color="cyan"
                closable
                closeIcon={<CloseOutlined style={{ color: 'white' }} />}
              >
                Custom Close
              </Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Checkable Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Tag.CheckableTag checked={true}>
                <CheckOutlined /> Selected
              </Tag.CheckableTag>
              <Tag.CheckableTag checked={false}>Unselected</Tag.CheckableTag>
              <Tag.CheckableTag checked={true} style={{ backgroundColor: '#5e72e4', color: 'white', borderColor: '#5e72e4' }}>
                Custom Style
              </Tag.CheckableTag>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Icon Tags</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Tag color="blue" icon={<i className="fab fa-twitter" />}>
                Twitter
              </Tag>
              <Tag color="geekblue" icon={<i className="fab fa-facebook" />}>
                Facebook
              </Tag>
              <Tag color="red" icon={<i className="fab fa-youtube" />}>
                Youtube
              </Tag>
              <Tag color="purple" icon={<i className="fab fa-instagram" />}>
                Instagram
              </Tag>
              <Tag color="cyan" icon={<i className="fab fa-linkedin" />}>
                LinkedIn
              </Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Tag Sizes</h3>}
          >
            <div className="flex flex-wrap items-center gap-3">
              <Tag color="blue" style={{ padding: '2px 8px', fontSize: '12px' }}>
                Small
              </Tag>
              <Tag color="blue" style={{ padding: '4px 12px', fontSize: '14px' }}>
                Default
              </Tag>
              <Tag color="blue" style={{ padding: '6px 16px', fontSize: '16px' }}>
                Large
              </Tag>
              <Tag color="blue" style={{ padding: '8px 20px', fontSize: '18px' }}>
                Extra Large
              </Tag>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Tags
