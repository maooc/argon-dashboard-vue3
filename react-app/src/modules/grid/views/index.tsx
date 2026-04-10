import React from 'react'
import { Card } from 'antd'
import GridSystem from './components/GridSystem'
import EqualWidth from './components/EqualWidth'
import OneColumnWidth from './components/OneColumnWidth'
import VariableWidth from './components/VariableWidth'
import MultiRow from './components/MultiRow'
import Mix from './components/Mix'

const Grid: React.FC = () => {
  return (
    <div className="w-full block mx-auto h-auto lg:max-w-2/3">
      <Card title="Grid system" className="mb-7.5">
        <GridSystem />
      </Card>

      <Card title="Equal-width" className="mb-7.5">
        <EqualWidth />
      </Card>

      <Card title="Setting one column width" className="mb-7.5">
        <OneColumnWidth />
      </Card>

      <Card title="Variable width content" className="mb-7.5">
        <VariableWidth />
      </Card>

      <Card title="Equal-width multi-row" className="mb-7.5">
        <MultiRow />
      </Card>

      <Card title="Mix and match" className="mb-7.5">
        <Mix />
      </Card>
    </div>
  )
}

export default Grid
