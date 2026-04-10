import React from 'react'
import { Card, Table, Progress } from 'antd'

const SocialTrafficTable: React.FC = () => {
  const columns = [
    {
      title: 'Referral',
      dataIndex: 'referral',
      key: 'referral',
    },
    {
      title: 'Visitors',
      dataIndex: 'visitors',
      key: 'visitors',
      width: 100,
    },
    {
      title: '',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress: number) => <Progress percent={progress} size="small" showInfo={false} />,
    },
  ]

  const data = [
    { key: '1', referral: 'Facebook', visitors: '1,480', progress: 60 },
    { key: '2', referral: 'Google', visitors: '4,807', progress: 80 },
    { key: '3', referral: 'Instagram', visitors: '3,678', progress: 75 },
    { key: '4', referral: 'Twitter', visitors: '2,645', progress: 50 },
  ]

  return (
    <div className="w-full">
      <Card title="Social traffic">
        <Table columns={columns} dataSource={data} pagination={false} size="small" />
      </Card>
    </div>
  )
}

export default SocialTrafficTable
