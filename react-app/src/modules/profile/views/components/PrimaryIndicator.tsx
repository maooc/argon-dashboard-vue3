import React from 'react'
import { Card } from 'antd'
import { ArrowUpOutlined } from '@ant-design/icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandPointUp } from '@fortawesome/free-solid-svg-icons'

const PrimaryIndicator: React.FC = () => {
  return (
    <div className="w-full">
      <Card className="border-white indicator bg-gradient-to-r from-info to-blue-410 border-0">
        <div className="flex flex-wrap">
          <div className="basis-0 grow">
            <div className="card-header">
              <h5 className="font-semibold text-0.8125 text-white mb-0">TOTAL TRAFFIC</h5>
            </div>
            <h2 className="text-xl text-white font-semibold mb-0 leading-7.5">350,897</h2>
          </div>
          <div className="w-12 h-12 text-center inline-flex items-center justify-center rounded-full text-black bg-white">
            <FontAwesomeIcon icon={faHandPointUp} size="lg" />
          </div>
        </div>
        <p className="mt-4 mb-0 text-sm">
          <span className="text-white mr-2 inline">
            <ArrowUpOutlined className="pb-1" />
            3.48%
          </span>
          <span className="whitespace-nowrap text-light">Since last month</span>
        </p>
      </Card>
    </div>
  )
}

export default PrimaryIndicator
