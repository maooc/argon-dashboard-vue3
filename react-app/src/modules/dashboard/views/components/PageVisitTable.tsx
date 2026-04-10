import React from 'react'
import { Card, Table } from 'antd'

const PageVisitTable: React.FC = () => {
  const columns = [
    {
      title: 'Page name',
      dataIndex: 'pageName',
      key: 'pageName',
    },
    {
      title: 'Visitors',
      dataIndex: 'visitors',
      key: 'visitors',
    },
    {
      title: 'Unique users',
      dataIndex: 'uniqueUsers',
      key: 'uniqueUsers',
    },
    {
      title: 'Bounce rate',
      dataIndex: 'bounceRate',
      key: 'bounceRate',
    },
  ]

  const data = [
    { key: '1', pageName: '/argon/', visitors: '4,569', uniqueUsers: '340', bounceRate: '46.53%' },
    { key: '2', pageName: '/argon/index.html', visitors: '3,985', uniqueUsers: '319', bounceRate: '46.53%' },
    { key: '3', pageName: '/argon/charts.html', visitors: '3,513', uniqueUsers: '294', bounceRate: '36.49%' },
    { key: '4', pageName: '/argon/tables.html', visitors: '2,050', uniqueUsers: '147', bounceRate: '50.87%' },
    { key: '5', pageName: '/argon/profile.html', visitors: '1,795', uniqueUsers: '190', bounceRate: '46.53%' },
  ]

  return (
    <div className="w-full">
      <Card title="Page visits">
        <Table columns={columns} dataSource={data} pagination={false} size="small" />
      </Card>
    </div>
  )
}

export default PageVisitTable
