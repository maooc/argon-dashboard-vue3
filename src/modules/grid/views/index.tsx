import React from 'react'
import { Row, Col, Card } from 'antd'

const Grid: React.FC = () => {
  const boxes = Array.from({ length: 12 }, (_, i) => i + 1)

  return (
    <div className="grid-page">
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Grid System</h3>}
          >
            <p className="text-gray-500 mb-6">
              Build layouts with a 12-column grid system using flexbox.
            </p>
            <Row gutter={[16, 16]}>
              {boxes.map((box) => (
                <Col xs={1} key={box}>
                  <div className="bg-indigo-410 text-white text-center py-2 rounded text-sm font-semibold">
                    1
                  </div>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Equal Width Columns</h3>}
          >
            <Row gutter={[16, 16]}>
              <Col xs={6}>
                <div className="bg-indigo-410 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-indigo-410 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
            </Row>
            <Row gutter={[16, 16]} className="mt-4">
              <Col xs={4}>
                <div className="bg-blue-500 text-white text-center py-3 rounded font-semibold">
                  col-4
                </div>
              </Col>
              <Col xs={4}>
                <div className="bg-blue-500 text-white text-center py-3 rounded font-semibold">
                  col-4
                </div>
              </Col>
              <Col xs={4}>
                <div className="bg-blue-500 text-white text-center py-3 rounded font-semibold">
                  col-4
                </div>
              </Col>
            </Row>
            <Row gutter={[16, 16]} className="mt-4">
              <Col xs={3}>
                <div className="bg-green-500 text-white text-center py-3 rounded font-semibold">
                  col-3
                </div>
              </Col>
              <Col xs={3}>
                <div className="bg-green-500 text-white text-center py-3 rounded font-semibold">
                  col-3
                </div>
              </Col>
              <Col xs={3}>
                <div className="bg-green-500 text-white text-center py-3 rounded font-semibold">
                  col-3
                </div>
              </Col>
              <Col xs={3}>
                <div className="bg-green-500 text-white text-center py-3 rounded font-semibold">
                  col-3
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">One Column Width</h3>}
          >
            <Row gutter={[16, 16]}>
              <Col xs={8}>
                <div className="bg-purple-500 text-white text-center py-3 rounded font-semibold">
                  col-8
                </div>
              </Col>
              <Col xs={16}>
                <div className="bg-purple-300 text-white text-center py-3 rounded font-semibold">
                  col-16
                </div>
              </Col>
            </Row>
            <Row gutter={[16, 16]} className="mt-4">
              <Col xs={4}>
                <div className="bg-purple-500 text-white text-center py-3 rounded font-semibold">
                  col-4
                </div>
              </Col>
              <Col xs={20}>
                <div className="bg-purple-300 text-white text-center py-3 rounded font-semibold">
                  col-20
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Variable Width Content</h3>}
          >
            <Row gutter={[16, 16]} justify="center">
              <Col xs={2}>
                <div className="bg-orange-500 text-white text-center py-3 rounded font-semibold">
                  1
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-orange-500 text-white text-center py-3 rounded font-semibold">
                  Variable Width Content
                </div>
              </Col>
              <Col xs={2}>
                <div className="bg-orange-500 text-white text-center py-3 rounded font-semibold">
                  1
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Multiple Row Heights</h3>}
          >
            <Row gutter={[16, 16]} align="middle">
              <Col xs={6}>
                <div className="bg-cyan-500 text-white text-center py-8 rounded font-semibold">
                  Align Middle
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-cyan-300 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-cyan-300 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
            </Row>
            <Row gutter={[16, 16]} align="bottom" className="mt-4">
              <Col xs={6}>
                <div className="bg-teal-500 text-white text-center py-8 rounded font-semibold">
                  Align Bottom
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-teal-300 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
              <Col xs={6}>
                <div className="bg-teal-300 text-white text-center py-3 rounded font-semibold">
                  col-6
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Order & Offset - Mix</h3>}
          >
            <Row gutter={[16, 16]}>
              <Col xs={8} order={2}>
                <div className="bg-pink-500 text-white text-center py-3 rounded font-semibold">
                  1st col, order 2
                </div>
              </Col>
              <Col xs={8} order={1}>
                <div className="bg-pink-400 text-white text-center py-3 rounded font-semibold">
                  2nd col, order 1
                </div>
              </Col>
              <Col xs={8} order={3}>
                <div className="bg-pink-300 text-white text-center py-3 rounded font-semibold">
                  3rd col, order 3
                </div>
              </Col>
            </Row>
            <Row gutter={[16, 16]} className="mt-4">
              <Col xs={6} offset={6}>
                <div className="bg-pink-500 text-white text-center py-3 rounded font-semibold">
                  col-6, offset-6
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Grid
