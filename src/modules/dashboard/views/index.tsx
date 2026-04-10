import React from 'react'
import { Row, Col, Card, Table, Tag, Progress } from 'antd'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  LineChartOutlined,
} from '@ant-design/icons'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

const Dashboard: React.FC = () => {
  const gradientLineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Sales',
        data: [65, 78, 66, 44, 56, 67, 75],
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  const barChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Performance',
        data: [30, 78, 56, 34, 100, 45, 13],
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderRadius: 6,
      },
    ],
  }

  const pageVisitColumns = [
    {
      title: 'PAGE NAME',
      dataIndex: 'page',
      key: 'page',
      render: (text: string) => <span className="font-semibold">{text}</span>,
    },
    {
      title: 'VISITORS',
      dataIndex: 'visitors',
      key: 'visitors',
      sorter: (a: any, b: any) => a.visitors - b.visitors,
    },
    {
      title: 'UNIQUE USERS',
      dataIndex: 'uniqueUsers',
      key: 'uniqueUsers',
    },
    {
      title: 'BOUNCE RATE',
      dataIndex: 'bounceRate',
      key: 'bounceRate',
      render: (rate: number) => (
        <span className={rate > 50 ? 'text-red-500' : 'text-green-500'}>
          {rate > 50 ? <ArrowDownOutlined /> : <ArrowUpOutlined />} {rate}%
        </span>
      ),
    },
  ]

  const pageVisitData = [
    { key: '1', page: '/argon/', visitors: 4569, uniqueUsers: 340, bounceRate: 46.53 },
    { key: '2', page: '/argon/index.html', visitors: 3985, uniqueUsers: 319, bounceRate: 46.53 },
    { key: '3', page: '/argon/charts.html', visitors: 3513, uniqueUsers: 294, bounceRate: 36.49 },
    { key: '4', page: '/argon/tables.html', visitors: 2050, uniqueUsers: 147, bounceRate: 50.87 },
    { key: '5', page: '/argon/profile.html', visitors: 1795, uniqueUsers: 190, bounceRate: 46.53 },
  ]

  const socialTrafficData = [
    { key: '1', referral: 'Facebook', visitors: 1480, percentage: 60, color: '#1877F2' },
    { key: '2', referral: 'LinkedIn', visitors: 5480, percentage: 70, color: '#0A66C2' },
    { key: '3', referral: 'Google', visitors: 4807, percentage: 80, color: '#EA4335' },
    { key: '4', referral: 'Instagram', visitors: 3678, percentage: 75, color: '#E4405F' },
    { key: '5', referral: 'Twitter', visitors: 2645, percentage: 30, color: '#1DA1F2' },
  ]

  const statsCards = [
    {
      title: 'Total Traffic',
      value: '350,897',
      change: '+3.48%',
      isUp: true,
      icon: <LineChartOutlined />,
      gradient: 'from-indigo-410 to-indigo-450',
    },
    {
      title: 'New Users',
      value: '2,356',
      change: '-3.48%',
      isUp: false,
      icon: <UserOutlined />,
      gradient: 'from-red-400 to-red-600',
    },
    {
      title: 'Sales',
      value: '924',
      change: '+1.10%',
      isUp: true,
      icon: <ShoppingCartOutlined />,
      gradient: 'from-green-400 to-green-600',
    },
    {
      title: 'Performance',
      value: '49.65%',
      change: '+12.10%',
      isUp: true,
      icon: <DollarOutlined />,
      gradient: 'from-orange-400 to-yellow-500',
    },
  ]

  return (
    <div className="w-full mx-auto">
      <div className="w-full animate-fade-in-up">
        <Row gutter={[24, 24]}>
          {statsCards.map((stat, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card className="shadow-lg border-0" bodyStyle={{ padding: '1.5rem' }}>
                <Row align="middle">
                  <Col span={12}>
                    <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                    <h3 className="text-xl font-bold mb-0">{stat.value}</h3>
                  </Col>
                  <Col span={12} className="text-right">
                    <div
                      className={`inline-flex p-3 rounded-full bg-gradient-to-r ${stat.gradient} text-white text-xl`}
                    >
                      {stat.icon}
                    </div>
                  </Col>
                </Row>
                <hr className="my-4 border-gray-100" />
                <p className="text-sm mb-0">
                  <span className={stat.isUp ? 'text-green-500' : 'text-red-500'}>
                    {stat.isUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {stat.change}
                  </span>{' '}
                  <span className="text-gray-500">Since last month</span>
                </p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className="mt-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <Row gutter={24}>
          <Col xs={24} lg={16} className="lg:mb-0 lg:pr-3.5 mb-6">
            <Card
              className="shadow-lg border-0"
              title={
                <div>
                  <h6 className="text-gray-400 text-xs font-bold uppercase mb-1">Overview</h6>
                  <h2 className="text-xl font-bold mb-0">Sales value</h2>
                </div>
              }
              bodyStyle={{ padding: '1.5rem' }}
            >
              <Line
                data={gradientLineData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { grid: { color: 'rgba(0,0,0,0.05)' } },
                    x: { grid: { display: false } },
                  },
                }}
                height={300}
              />
            </Card>
          </Col>
          <Col xs={24} lg={8} className="lg:pl-3.5">
            <Card
              className="shadow-lg border-0 h-full"
              title={
                <div>
                  <h6 className="text-gray-400 text-xs font-bold uppercase mb-1">Performance</h6>
                  <h2 className="text-xl font-bold mb-0">Total orders</h2>
                </div>
              }
              bodyStyle={{ padding: '1.5rem' }}
            >
              <Bar
                data={barChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { grid: { color: 'rgba(0,0,0,0.05)' } },
                    x: { grid: { display: false } },
                  },
                }}
                height={300}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className="mt-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <Row gutter={24}>
          <Col xs={24} lg={16} className="lg:mb-0 lg:pr-3.5">
            <Card
              className="shadow-lg border-0"
              title={
                <div>
                  <h6 className="text-gray-400 text-xs font-bold uppercase mb-1">Development</h6>
                  <h2 className="text-xl font-bold mb-0">Page visits</h2>
                </div>
              }
              bodyStyle={{ padding: 0 }}
            >
              <Table
                columns={pageVisitColumns}
                dataSource={pageVisitData}
                pagination={false}
                className="px-4"
              />
            </Card>
          </Col>
          <Col xs={24} lg={8} className="lg:pl-3.5">
            <Card
              className="shadow-lg border-0"
              title={
                <div>
                  <h6 className="text-gray-400 text-xs font-bold uppercase mb-1">Performance</h6>
                  <h2 className="text-xl font-bold mb-0">Social traffic</h2>
                </div>
              }
              bodyStyle={{ padding: '1.5rem' }}
            >
              {socialTrafficData.map((item) => (
                <div key={item.key} className="mb-4 last:mb-0">
                  <Row align="middle" className="mb-2">
                    <Col span={12}>
                      <Tag color={item.color} style={{ border: 'none', padding: '4px 8px' }}>
                        {item.referral}
                      </Tag>
                    </Col>
                    <Col span={12} className="text-right">
                      <span className="text-sm font-medium">{item.visitors.toLocaleString()}</span>
                    </Col>
                  </Row>
                  <Progress
                    percent={item.percentage}
                    showInfo={false}
                    strokeColor={item.color}
                    size="small"
                  />
                </div>
              ))}
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Dashboard
