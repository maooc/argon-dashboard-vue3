import React from 'react'
import { Row, Col, Card, Form, Input, Button, Progress, Avatar, Statistic } from 'antd'
import {
  UserOutlined,
  MailOutlined,
  HomeOutlined,
  BuildOutlined,
  EnvironmentOutlined,
  CheckOutlined,
  WarningOutlined,
  BookOutlined,
  ApartmentOutlined,
} from '@ant-design/icons'

const Profile: React.FC = () => {
  const [form] = Form.useForm()

  const skills = [
    { name: 'HTML', progress: 90, color: '#f06529' },
    { name: 'CSS', progress: 85, color: '#2965f1' },
    { name: 'JavaScript', progress: 75, color: '#f0db4f' },
    { name: 'TypeScript', progress: 65, color: '#3178c6' },
    { name: 'React', progress: 88, color: '#61dafb' },
  ]

  const stats = [
    { title: 'Projects', value: 22, prefix: <BuildOutlined /> },
    { title: 'Followers', value: '10.5K', prefix: <UserOutlined /> },
    { title: 'Following', value: 89, prefix: <UserOutlined /> },
  ]

  return (
    <div className="profile-page">
      <div
        className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[50vh]"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1499336315816-097655dcfbda?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-indigo-410/75"></div>
      </div>

      <section className="relative block py-0">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4 -mt-24">
            <Col xs={24} lg={8} className="px-4 mb-6 lg:mb-0">
              <Card className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg mt-16">
                <div className="px-6">
                  <div className="flex flex-wrap justify-center">
                    <div className="w-full px-4 flex justify-center -mt-20">
                      <Avatar
                        size={120}
                        src="/src/assets/images/John_Snow.png"
                        className="border-4 border-white shadow-lg"
                        icon={<UserOutlined />}
                      />
                    </div>
                    <div className="w-full px-4 text-center mt-8">
                      <h3 className="text-xl font-semibold leading-normal mb-2 text-slate-700">
                        John Snow
                      </h3>
                      <div className="text-sm leading-normal mt-0 mb-2 text-slate-400 font-bold uppercase">
                        <EnvironmentOutlined className="mr-2 text-lg opacity-75" />
                        Los Angeles, California
                      </div>
                      <div className="mb-2 text-slate-600 mt-2">
                        <ApartmentOutlined className="mr-2 text-lg opacity-75" />
                        Solution Manager - Creative Tim Officer
                      </div>
                      <div className="mb-2 text-slate-600">
                        <BookOutlined className="mr-2 text-lg opacity-75" />
                        University of Computer Science
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-8 py-6 border-t border-slate-200">
                    <Row>
                      {stats.map((stat, index) => (
                        <Col span={8} key={index}>
                          <Statistic
                            title={stat.title}
                            value={stat.value}
                            valueStyle={{ color: '#3f8600', fontSize: '1.1rem' }}
                            prefix={stat.prefix}
                          />
                        </Col>
                      ))}
                    </Row>
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={16} className="px-4">
              <Card className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-slate-100 border-0 mt-16">
                <div className="rounded-t bg-white mb-0 px-6 py-6">
                  <div className="text-center flex justify-between">
                    <h6 className="text-slate-700 text-xl font-bold">My account</h6>
                    <Button type="primary">Edit Profile</Button>
                  </div>
                </div>
                <div className="flex-auto px-4 lg:px-10 py-10 pt-0">
                  <Form form={form} layout="vertical">
                    <h6 className="text-slate-400 text-sm font-bold mb-6 uppercase">
                      User Information
                    </h6>
                    <Row gutter={24}>
                      <Col xs={24} md={12}>
                        <Form.Item label="Username" name="username">
                          <Input
                            prefix={<UserOutlined />}
                            defaultValue="john.snow"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item label="Email address" name="email">
                          <Input
                            prefix={<MailOutlined />}
                            defaultValue="john@snow.com"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={24}>
                      <Col xs={24} md={12}>
                        <Form.Item label="First Name" name="firstName">
                          <Input defaultValue="John" size="large" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item label="Last Name" name="lastName">
                          <Input defaultValue="Snow" size="large" />
                        </Form.Item>
                      </Col>
                    </Row>
                    <hr className="border-slate-200 my-6" />
                    <h6 className="text-slate-400 text-sm font-bold mb-6 uppercase">
                      Contact Information
                    </h6>
                    <Row gutter={24}>
                      <Col xs={24}>
                        <Form.Item label="Address" name="address">
                          <Input
                            prefix={<HomeOutlined />}
                            defaultValue="123 Main Street, Suite 100"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={24}>
                      <Col xs={24} md={8}>
                        <Form.Item label="City" name="city">
                          <Input
                            prefix={<EnvironmentOutlined />}
                            defaultValue="Los Angeles"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item label="Country" name="country">
                          <Input
                            prefix={<ApartmentOutlined />}
                            defaultValue="United States"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={8}>
                        <Form.Item label="Postal Code" name="postalCode">
                          <Input defaultValue="90210" size="large" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Form>
                </div>
              </Card>
            </Col>
          </div>

          <div className="flex flex-wrap mt-6 -mx-4">
            <Col xs={24} md={12} className="px-4">
              <Card className="w-full mb-6 shadow-lg rounded-lg">
                <div className="rounded-t bg-white mb-0 px-6 py-6">
                  <div className="text-center flex justify-between">
                    <h6 className="text-slate-700 text-xl font-bold">Skills Progress</h6>
                    <CheckOutlined className="text-green-500 text-xl" />
                  </div>
                </div>
                <div className="p-6">
                  {skills.map((skill, index) => (
                    <div key={index} className="mb-6 last:mb-0">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-slate-600">{skill.name}</span>
                        <span className="text-sm font-semibold" style={{ color: skill.color }}>
                          {skill.progress}%
                        </span>
                      </div>
                      <Progress
                        percent={skill.progress}
                        strokeColor={skill.color}
                        showInfo={false}
                        strokeWidth={10}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
            <Col xs={24} md={12} className="px-4">
              <Card className="w-full mb-6 shadow-lg rounded-lg">
                <div className="rounded-t bg-white mb-0 px-6 py-6">
                  <div className="text-center flex justify-between">
                    <h6 className="text-slate-700 text-xl font-bold">Important Indicators</h6>
                    <WarningOutlined className="text-yellow-500 text-xl" />
                  </div>
                </div>
                <div className="p-6">
                  {[
                    { title: 'Update profile information', status: 'pending' },
                    { title: 'Verify email address', status: 'success' },
                    { title: 'Complete security checklist', status: 'warning' },
                    { title: 'Connect social accounts', status: 'pending' },
                    { title: 'Set up two-factor auth', status: 'success' },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0"
                    >
                      <span className="text-slate-600">{item.title}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === 'success'
                            ? 'bg-green-100 text-green-600'
                            : item.status === 'warning'
                            ? 'bg-yellow-100 text-yellow-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Profile
