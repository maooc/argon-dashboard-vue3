import React from 'react'
import { Card, List } from 'antd'

const ListGroupCard: React.FC = () => {
  const data = [
    { title: 'Cras justo odio', description: '' },
    { title: 'Dapibus ac facilisis in', description: '' },
    { title: 'Morbi leo risus', description: '' },
    { title: 'Porta ac consectetur ac', description: '' },
    { title: 'Vestibulum at eros', description: '' },
  ]

  return (
    <Card title="List group" className="border-white">
      <List
        dataSource={data}
        renderItem={(item) => (
          <List.Item className="hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0">
            <span>{item.title}</span>
          </List.Item>
        )}
      />
    </Card>
  )
}

export default ListGroupCard
