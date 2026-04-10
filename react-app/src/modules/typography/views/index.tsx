import React from 'react'
import { Card } from 'antd'
import Heading from './components/Heading'
import DisplayTitle from './components/DisplayTitle'
import SpecializedTitle from './components/SpecializedTitle'
import Paragraphs from './components/Paragraphs'

const Typography: React.FC = () => {
  return (
    <div className="w-full block mx-auto h-auto lg:max-w-2/3">
      <Card title="Headings" className="mb-7.5">
        <Heading />
      </Card>

      <Card title="Display titles" className="mb-7.5">
        <DisplayTitle />
      </Card>

      <Card title="Specialized titles" className="mb-7.5">
        <SpecializedTitle />
      </Card>

      <Card title="Paragraphs" className="mb-7.5">
        <Paragraphs />
      </Card>
    </div>
  )
}

export default Typography
