import React from 'react'
import { Card, Tag, Space } from 'antd'

const Tags: React.FC = () => {
  return (
    <div className="w-full">
      <Card title="Tags" className="mb-6">
        <Space wrap>
          <Tag>Default</Tag>
          <Tag color="magenta">magenta</Tag>
          <Tag color="red">red</Tag>
          <Tag color="volcano">volcano</Tag>
          <Tag color="orange">orange</Tag>
          <Tag color="gold">gold</Tag>
          <Tag color="lime">lime</Tag>
          <Tag color="green">green</Tag>
          <Tag color="cyan">cyan</Tag>
          <Tag color="blue">blue</Tag>
          <Tag color="geekblue">geekblue</Tag>
          <Tag color="purple">purple</Tag>
        </Space>
      </Card>
      <Card title="Closable Tags" className="mb-6">
        <Space wrap>
          <Tag closable>Tag 1</Tag>
          <Tag closable color="blue">Tag 2</Tag>
          <Tag closable color="green">Tag 3</Tag>
        </Space>
      </Card>
      <Card title="Icon Tags">
        <Space wrap>
          <Tag icon={<span>🎬</span>} color="magenta">Movie</Tag>
          <Tag icon={<span>🎵</span>} color="blue">Music</Tag>
          <Tag icon={<span>📚</span>} color="green">Book</Tag>
        </Space>
      </Card>
    </div>
  )
}

export default Tags
