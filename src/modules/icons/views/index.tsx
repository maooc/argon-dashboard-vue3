import React from 'react'
import { Row, Col, Card } from 'antd'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Icons: React.FC = () => {
  const solidIcons = [
    'home', 'user', 'cog', 'heart', 'star', 'bell', 'envelope', 'search',
    'lock', 'eye', 'check', 'times', 'plus', 'minus', 'edit', 'trash',
    'download', 'upload', 'share', 'calendar', 'clock', 'map-marker',
    'phone', 'building', 'chart-bar', 'chart-line', 'database', 'folder',
    'file', 'image', 'video', 'music', 'link', 'bookmark', 'tag', 'filter',
    'sort', 'refresh', 'cogs', 'user-circle', 'users', 'shopping-cart', 'credit-card',
    'wallet', 'gift', 'award', 'trophy', 'flag', 'lightbulb', 'bell', 'anchor'
  ]

  const brandIcons = [
    ['fab', 'twitter'], ['fab', 'facebook'], ['fab', 'instagram'], ['fab', 'linkedin'],
    ['fab', 'youtube'], ['fab', 'github'], ['fab', 'dribbble'], ['fab', 'slack'],
    ['fab', 'discord'], ['fab', 'spotify'], ['fab', 'apple'], ['fab', 'google'],
    ['fab', 'microsoft'], ['fab', 'amazon'], ['fab', 'paypal'], ['fab', 'stripe']
  ]

  return (
    <div className="icons-page">
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Solid Icons ({solidIcons.length})</h3>}
          >
            <div className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
              {solidIcons.map((icon) => (
                <div
                  key={icon}
                  className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <FontAwesomeIcon
                    icon={icon as any}
                    className="text-2xl text-gray-700 mb-2"
                  />
                  <span className="text-xs text-gray-500 text-center">{icon}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Brand Icons ({brandIcons.length})</h3>}
          >
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {brandIcons.map(([prefix, icon]) => (
                <div
                  key={icon as string}
                  className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <FontAwesomeIcon
                    icon={[prefix as any, icon as any]}
                    className="text-2xl text-gray-700 mb-2"
                  />
                  <span className="text-xs text-gray-500 text-center">{icon}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Icon Sizes & Colors</h3>}
          >
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} md={12}>
                <h5 className="font-bold mb-4">Sizes</h5>
                <div className="flex items-end gap-6">
                  <FontAwesomeIcon icon="star" size="xs" className="text-indigo-410" />
                  <FontAwesomeIcon icon="star" size="sm" className="text-indigo-410" />
                  <FontAwesomeIcon icon="star" className="text-indigo-410" />
                  <FontAwesomeIcon icon="star" size="lg" className="text-indigo-410" />
                  <FontAwesomeIcon icon="star" size="2x" className="text-indigo-410" />
                  <FontAwesomeIcon icon="star" size="3x" className="text-indigo-410" />
                </div>
              </Col>
              <Col xs={24} md={12}>
                <h5 className="font-bold mb-4">Colors</h5>
                <div className="flex items-center gap-6">
                  <FontAwesomeIcon icon="heart" size="2x" className="text-red-500" />
                  <FontAwesomeIcon icon="heart" size="2x" className="text-blue-500" />
                  <FontAwesomeIcon icon="heart" size="2x" className="text-green-500" />
                  <FontAwesomeIcon icon="heart" size="2x" className="text-yellow-500" />
                  <FontAwesomeIcon icon="heart" size="2x" className="text-purple-500" />
                  <FontAwesomeIcon icon="heart" size="2x" className="text-indigo-410" />
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Icons
