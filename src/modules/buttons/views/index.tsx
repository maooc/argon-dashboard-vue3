import React from 'react'
import { Row, Col, Card, Button } from 'antd'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Buttons: React.FC = () => {
  return (
    <div className="buttons-page">
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Color Buttons</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Button type="primary" size="large">Primary</Button>
              <Button type="primary" danger size="large">Danger</Button>
              <Button size="large" style={{ backgroundColor: '#2dce89', borderColor: '#2dce89', color: 'white' }}>Success</Button>
              <Button size="large" style={{ backgroundColor: '#11cdef', borderColor: '#11cdef', color: 'white' }}>Info</Button>
              <Button size="large" style={{ backgroundColor: '#fb6340', borderColor: '#fb6340', color: 'white' }}>Warning</Button>
              <Button size="large" style={{ backgroundColor: '#212529', borderColor: '#212529', color: 'white' }}>Default</Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Outline Buttons</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Button size="large">Primary</Button>
              <Button size="large" danger>Danger</Button>
              <Button size="large" style={{ color: '#2dce89', borderColor: '#2dce89' }}>Success</Button>
              <Button size="large" style={{ color: '#11cdef', borderColor: '#11cdef' }}>Info</Button>
              <Button size="large" style={{ color: '#fb6340', borderColor: '#fb6340' }}>Warning</Button>
              <Button size="large">Default</Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Size Buttons</h3>}
          >
            <div className="flex flex-wrap items-center gap-3">
              <Button type="primary" size="small">Small</Button>
              <Button type="primary">Regular</Button>
              <Button type="primary" size="large">Large</Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Social Buttons</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={['fab', 'twitter']} className="text-blue-400" />}
              >
                Connect with Twitter
              </Button>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={['fab', 'facebook']} className="text-blue-600" />}
              >
                Share on Facebook
              </Button>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={['fab', 'google']} className="text-red-500" />}
              >
                Login with Google
              </Button>
              <Button
                size="large"
                icon={<FontAwesomeIcon icon={['fab', 'github']} className="text-gray-800" />}
              >
                Star on Github
              </Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0 bg-indigo-410"
            title={<h3 className="text-lg font-bold mb-0 text-white">Button Groups</h3>}
          >
            <div className="flex">
              <Button type="primary">Left</Button>
              <Button type="primary">Middle</Button>
              <Button type="primary">Right</Button>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Icon Buttons</h3>}
          >
            <div className="flex flex-wrap gap-3">
              <Button type="primary" shape="circle" size="large">
                <FontAwesomeIcon icon="heart" />
              </Button>
              <Button type="primary" danger shape="circle" size="large">
                <FontAwesomeIcon icon="star" />
              </Button>
              <Button shape="circle" size="large">
                <FontAwesomeIcon icon="user" />
              </Button>
              <Button type="primary" shape="round" size="large">
                <FontAwesomeIcon icon="download" className="mr-2" /> Download
              </Button>
              <Button type="primary" danger shape="round" size="large">
                <FontAwesomeIcon icon="trash" className="mr-2" /> Delete
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Buttons
