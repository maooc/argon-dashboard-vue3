import React from 'react'
import { Row, Col, Card, Avatar, Button, Progress, Statistic } from 'antd'
import {
  UserOutlined,
  MailOutlined,
  TwitterOutlined,
  FacebookOutlined,
  InstagramOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Cards: React.FC = () => {
  return (
    <div className="cards-page">
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12} lg={6}>
          <Card
            className="shadow-lg border-0 text-center"
            bodyStyle={{ padding: '2rem' }}
            cover={
              <img
                alt="example"
                src="https://images.unsplash.com/photo-1499336315816-097655dcfbda?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80"
                style={{ height: '150px', objectFit: 'cover' }}
              />
            }
          >
            <Avatar
              size={80}
              src="/src/assets/images/John_Snow.png"
              className="-mt-16 border-4 border-white shadow-lg"
              icon={<UserOutlined />}
            />
            <h3 className="text-lg font-bold mt-4 mb-1">John Snow</h3>
            <p className="text-gray-500 mb-4">Senior Developer</p>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic title="Posts" value={89} valueStyle={{ fontSize: '1rem' }} />
              </Col>
              <Col span={8}>
                <Statistic title="Followers" value="1.5K" valueStyle={{ fontSize: '1rem' }} />
              </Col>
              <Col span={8}>
                <Statistic title="Following" value={260} valueStyle={{ fontSize: '1rem' }} />
              </Col>
            </Row>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Card className="shadow-lg border-0" bodyStyle={{ padding: '2rem' }}>
            <div className="text-center mb-6">
              <FontAwesomeIcon
                icon="quote-left"
                className="text-3xl text-gray-300 mb-4"
              />
              <p className="italic text-gray-600">
                "Don't walk behind me; I may not lead. Don't walk in front of me; I may not follow. Just walk beside me and be my friend."
              </p>
            </div>
            <hr className="my-4" />
            <div className="flex items-center">
              <Avatar size={48} src="/src/assets/images/John_Snow.png" />
              <div className="ml-3">
                <h4 className="font-bold mb-0">Albert Einstein</h4>
                <p className="text-gray-500 text-sm mb-0">Physicist</p>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Card className="shadow-lg border-0 bg-gradient-to-r from-indigo-410 to-indigo-450" bodyStyle={{ padding: '2rem' }}>
            <h5 className="text-white/80 text-sm uppercase mb-2">Performance</h5>
            <Row className="mb-4">
              <Col span={12}>
                <h3 className="text-white text-2xl font-bold mb-0">49.65%</h3>
              </Col>
              <Col span={12} className="text-right">
                <span className="text-white flex items-center justify-end">
                  <ArrowUpOutlined className="mr-1" /> 3.48%
                </span>
              </Col>
            </Row>
            <Progress
              percent={49.65}
              showInfo={false}
              strokeColor="white"
              trailColor="rgba(255,255,255,0.3)"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} lg={6}>
          <Card className="shadow-lg border-0" bodyStyle={{ padding: '2rem' }}>
            <h5 className="text-gray-500 text-sm uppercase mb-2">Total Traffic</h5>
            <Row className="mb-4">
              <Col span={12}>
                <h3 className="text-2xl font-bold mb-0">350,897</h3>
              </Col>
              <Col span={12} className="text-right">
                <span className="text-red-500 flex items-center justify-end">
                  <ArrowDownOutlined className="mr-1" /> 3.48%
                </span>
              </Col>
            </Row>
            <Progress
              percent={75}
              showInfo={false}
              strokeColor="#fb6340"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card className="shadow-lg border-0" bodyStyle={{ padding: '2rem' }}>
            <h4 className="font-bold mb-6">Team Members</h4>
            {[
              { name: 'John Smith', role: 'Founder', img: 'team-1.jpg' },
              { name: 'Alexa Liras', role: 'Developer', img: 'team-2.jpg' },
              { name: 'Laurent Perrier', role: 'Designer', img: 'team-3.jpg' },
              { name: 'Michael Levi', role: 'Developer', img: 'team-4.jpg' },
            ].map((member, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
              >
                <div className="flex items-center">
                  <Avatar size={48} src={`/src/assets/images/${member.img}`} />
                  <div className="ml-3">
                    <h5 className="font-bold mb-0">{member.name}</h5>
                    <p className="text-gray-500 text-sm mb-0">{member.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="text" shape="circle" icon={<MailOutlined />} />
                  <Button type="text" shape="circle" icon={<TwitterOutlined />} />
                </div>
              </div>
            ))}
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card className="shadow-lg border-0" bodyStyle={{ padding: '2rem' }}>
            <h4 className="font-bold mb-6">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <FontAwesomeIcon icon="building" className="text-gray-400 mt-1 mr-4" />
                <div>
                  <h5 className="font-bold mb-1">Company Name</h5>
                  <p className="text-gray-500 mb-0">Creative Tim Ltd.</p>
                </div>
              </div>
              <div className="flex items-start">
                <FontAwesomeIcon icon="location-dot" className="text-gray-400 mt-1 mr-4" />
                <div>
                  <h5 className="font-bold mb-1">Address</h5>
                  <p className="text-gray-500 mb-0">123 Main Street, Suite 100</p>
                  <p className="text-gray-500 mb-0">Los Angeles, CA 90210</p>
                </div>
              </div>
              <div className="flex items-start">
                <FontAwesomeIcon icon="envelope" className="text-gray-400 mt-1 mr-4" />
                <div>
                  <h5 className="font-bold mb-1">Email</h5>
                  <p className="text-gray-500 mb-0">hello@creative-tim.com</p>
                </div>
              </div>
            </div>
            <hr className="my-6" />
            <div className="flex gap-4">
              <Button type="text" shape="circle" icon={<TwitterOutlined />} />
              <Button type="text" shape="circle" icon={<FacebookOutlined />} />
              <Button type="text" shape="circle" icon={<InstagramOutlined />} />
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card className="shadow-lg border-0" bodyStyle={{ padding: '2rem' }}>
            <h4 className="font-bold mb-6">List Group</h4>
            <ul className="list-none p-0 m-0">
              {[
                { title: 'Updates', badge: 'New', color: 'blue' },
                { title: 'Messages', badge: '5', color: 'green' },
                { title: 'Notifications', badge: '12', color: 'red' },
                { title: 'Settings', badge: '', color: '' },
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between py-4 px-4 border border-gray-100 border-b-0 first:rounded-t-lg last:rounded-b-lg last:border-b"
                >
                  <span className="font-medium">{item.title}</span>
                  {item.badge && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        item.color === 'blue'
                          ? 'bg-blue-100 text-blue-600'
                          : item.color === 'green'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Cards
