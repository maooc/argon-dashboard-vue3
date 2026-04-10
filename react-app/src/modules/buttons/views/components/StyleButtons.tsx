import React from 'react'
import { Button, Space } from 'antd'
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons'

const StyleButtons: React.FC = () => {
  return (
    <Space wrap>
      <Button type="primary" icon={<SearchOutlined />}>Search</Button>
      <Button icon={<DownloadOutlined />}>Download</Button>
      <Button type="primary" loading>Loading</Button>
      <Button type="primary" shape="circle" icon={<SearchOutlined />} />
      <Button type="primary" icon={<SearchOutlined />}>Search</Button>
      <Button block>Block Button</Button>
    </Space>
  )
}

export default StyleButtons
