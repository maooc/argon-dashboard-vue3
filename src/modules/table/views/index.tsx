import React from 'react'
import { Row, Col, Card, Table, Tag, Space, Button, Avatar, Badge } from 'antd'
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  CheckOutlined,
  CloseOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons'

const Tables: React.FC = () => {
  const projectColumns = [
    {
      title: 'PROJECT',
      dataIndex: 'project',
      key: 'project',
      width: '30%',
      render: (text: string, record: any) => (
        <Space>
          <Avatar size={48} src={record.avatar} />
          <div>
            <p className="font-semibold mb-0">{text}</p>
            <p className="text-gray-500 text-xs mb-0">{record.budget}</p>
          </div>
        </Space>
      ),
    },
    {
      title: 'BUDGET',
      dataIndex: 'amount',
      key: 'amount',
      sorter: (a: any, b: any) => a.amountValue - b.amountValue,
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const color =
          status === 'completed'
            ? 'success'
            : status === 'pending'
            ? 'warning'
            : status === 'delayed'
            ? 'error'
            : 'processing'
        return <Tag color={color}>{status.toUpperCase()}</Tag>
      },
    },
    {
      title: 'COMPLETION',
      dataIndex: 'completion',
      key: 'completion',
      render: (completion: number) => (
        <div className="flex items-center">
          <span className={completion > 60 ? 'text-green-500' : 'text-red-500'}>
            {completion > 60 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {completion}%
          </span>
        </div>
      ),
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      render: () => (
        <Space>
          <Button type="text" shape="circle" icon={<EyeOutlined />} />
          <Button type="text" shape="circle" icon={<EditOutlined />} />
          <Button type="text" shape="circle" danger icon={<DeleteOutlined />} />
        </Space>
      ),
    },
  ]

  const projectData = [
    {
      key: '1',
      project: 'Argon Design System',
      budget: '$2,500 - UI/UX Design',
      amount: '$14,000',
      amountValue: 14000,
      status: 'pending',
      completion: 60,
      avatar: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    },
    {
      key: '2',
      project: 'Angular Now UI Kit PRO',
      budget: '$1,800 - Development',
      amount: '$23,000',
      amountValue: 23000,
      status: 'completed',
      completion: 100,
      avatar: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    },
    {
      key: '3',
      project: 'Black Dashboard',
      budget: '$3,150 - Development',
      amount: '$500',
      amountValue: 500,
      status: 'delayed',
      completion: 72,
      avatar: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    },
    {
      key: '4',
      project: 'React Material Dashboard',
      budget: '$4,400 - Full Stack',
      amount: '$18,300',
      amountValue: 18300,
      status: 'on schedule',
      completion: 90,
      avatar: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    },
    {
      key: '5',
      project: 'Vue Paper UI Kit PRO',
      budget: '$2,200 - UI/UX Design',
      amount: '$7,800',
      amountValue: 7800,
      status: 'completed',
      completion: 100,
      avatar: 'https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    },
  ]

  const memberColumns = [
    {
      title: 'MEMBER',
      dataIndex: 'member',
      key: 'member',
      render: (text: string, record: any) => (
        <Space>
          <Avatar size={40} src={record.avatar} />
          <div>
            <p className="font-semibold mb-0">{text}</p>
            <p className="text-gray-500 text-xs mb-0">{record.role}</p>
          </div>
        </Space>
      ),
    },
    {
      title: 'ROLE',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (online: boolean) => (
        <Badge status={online ? 'success' : 'default'} text={online ? 'Online' : 'Offline'} />
      ),
    },
    {
      title: 'EMPLOYED',
      dataIndex: 'employed',
      key: 'employed',
    },
    {
      title: '',
      key: 'action',
      render: () => <Button type="link">Edit</Button>,
    },
  ]

  const memberData = [
    {
      key: '1',
      member: 'John Michael',
      role: 'Manager',
      status: true,
      employed: '23/04/18',
      avatar: 'src/assets/images/team-1.jpg',
    },
    {
      key: '2',
      member: 'Alexa Liras',
      role: 'Programmer',
      status: true,
      employed: '11/01/19',
      avatar: 'src/assets/images/team-2.jpg',
    },
    {
      key: '3',
      member: 'Laurent Perrier',
      role: 'Executive',
      status: false,
      employed: '19/09/17',
      avatar: 'src/assets/images/team-3.jpg',
    },
    {
      key: '4',
      member: 'Michael Levi',
      role: 'Developer',
      status: true,
      employed: '24/12/18',
      avatar: 'src/assets/images/team-4.jpg',
    },
  ]

  return (
    <div className="tables-page">
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={
              <div>
                <h3 className="text-lg font-bold mb-0">Projects</h3>
                <p className="text-gray-500 text-sm mb-0">
                  <span className="text-green-500 font-semibold">30 done</span> this month
                </p>
              </div>
            }
            bodyStyle={{ padding: 0 }}
          >
            <Table
              columns={projectColumns}
              dataSource={projectData}
              pagination={false}
              className="px-6 py-4"
            />
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={
              <div>
                <h3 className="text-lg font-bold mb-0">Team Members</h3>
              </div>
            }
            bodyStyle={{ padding: 0 }}
          >
            <Table
              columns={memberColumns}
              dataSource={memberData}
              pagination={false}
              className="px-6 py-4"
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Tables
