import { useEffect, useState } from 'react';
import GradientLineChart from './components/GradientLineChart';
import TotalBarChart from './components/TotalBarChart';
import PageVisitTable from './components/PageVisitTable';
import SocialTrafficTable from './components/SocialTrafficTable';
import AnalysisCard from '../../cards/views/components/AnalysisCard';

const Dashboard = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full mx-auto">
      <div className={`w-full ${mounted ? 'slide-up' : 'opacity-0'}`}>
        <AnalysisCard />
      </div>

      <div 
        className={`mt-6 ${mounted ? 'slide-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.1s' }}
      >
        <div className="flex flex-wrap">
          <div className="lg:flex-8 lg:max-w-2/3 w-full lg:mb-0 lg:pr-3.5 mb-6">
            <GradientLineChart />
          </div>
          <div className="lg:flex-4 lg:max-w-1/3 w-full lg:pl-3.5">
            <TotalBarChart />
          </div>
        </div>
      </div>

      <div 
        className={`mt-6 ${mounted ? 'slide-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.2s' }}
      >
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
  );
};

export default Dashboard;
