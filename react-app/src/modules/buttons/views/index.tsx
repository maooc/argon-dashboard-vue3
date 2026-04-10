import React from 'react'
import { Card } from 'antd'
import ColorButtons from './components/ColorButtons'
import OutlineButtons from './components/OutlineButtons'
import SizeButtons from './components/SizeButtons'
import StyleButtons from './components/StyleButtons'
import GroupButtons from './components/GroupButtons'
import SocialButtons from './components/SocialButtons'

const Buttons: React.FC = () => {
  return (
    <div className="w-full">
      <Card title="Button Styles" className="mb-6">
        <StyleButtons />
      </Card>
      <Card title="Button Colors" className="mb-6">
        <ColorButtons />
      </Card>
      <Card title="Outline Buttons" className="mb-6">
        <OutlineButtons />
      </Card>
      <Card title="Button Sizes" className="mb-6">
        <SizeButtons />
      </Card>
      <Card title="Button Groups" className="mb-6">
        <GroupButtons />
      </Card>
      <Card title="Social Buttons">
        <SocialButtons />
      </Card>
    </div>
  )
}

export default Buttons
