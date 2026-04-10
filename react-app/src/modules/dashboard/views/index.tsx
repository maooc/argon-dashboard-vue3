import React from 'react'
import AnalysisCard from 'modules/cards/views/components/AnalysisCard'
import GradientLineChart from './components/GradientLineChart'
import TotalBarChart from './components/TotalBarChart'
import PageVisitTable from './components/PageVisitTable'
import SocialTrafficTable from './components/SocialTrafficTable'

const Dashboard: React.FC = () => {
  return (
    <div className="w-full mx-auto">
      <div className="w-full">
        <AnalysisCard />
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap">
          <div className="lg:flex-8 lg:max-w-2/3 w-full lg:mb-0 lg:pr-3.5 mb-6">
            <GradientLineChart />
          </div>
          <div className="lg:flex-4 lg:max-w-1/3 w-full lg:pl-3.5">
            <TotalBarChart />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap">
          <div className="lg:flex-8 lg:max-w-2/3 w-full lg:mb-0 lg:pr-3.5">
            <PageVisitTable />
          </div>
          <div className="lg:flex-4 lg:max-w-1/3 w-full lg:pl-3.5">
            <SocialTrafficTable />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
