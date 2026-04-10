import { useState } from 'react';
import {
  UsersIcon,
  ChartBarIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/solid';

interface CardData {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: any;
  iconBg: string;
}

const AnalysisCard = () => {
  const [cards] = useState<CardData[]>([
    {
      title: 'TRAFFIC',
      value: '350,897',
      change: '3.48%',
      changeType: 'increase',
      icon: UsersIcon,
      iconBg: 'bg-gradient-to-r from-red-500 to-orange-600',
    },
    {
      title: 'NEW USERS',
      value: '2,356',
      change: '3.48%',
      changeType: 'decrease',
      icon: ChartBarIcon,
      iconBg: 'bg-gradient-to-r from-orange-500 to-yellow-500',
    },
    {
      title: 'SALES',
      value: '924',
      change: '1.10%',
      changeType: 'decrease',
      icon: UserGroupIcon,
      iconBg: 'bg-gradient-to-r from-green-400 to-teal-500',
    },
    {
      title: 'PERFORMANCE',
      value: '49,65%',
      change: '12%',
      changeType: 'increase',
      icon: ArrowTrendingUpIcon,
      iconBg: 'bg-gradient-to-r from-indigo-500 to-purple-600',
    },
  ]);

  return (
    <div className="flex flex-wrap -mx-3">
      {cards.map((card, index) => (
        <div key={index} className="w-full md:w-6/12 lg:w-3/12 px-3 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <div className="flex items-center">
              <div className={`${card.iconBg} rounded-full p-3 mr-4`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h5 className="text-gray-400 text-xs font-bold uppercase tracking-wide">
                  {card.title}
                </h5>
                <span className="text-2xl font-bold text-gray-800">{card.value}</span>
              </div>
            </div>
            <div className="mt-4">
              <span
                className={`text-sm font-semibold ${
                  card.changeType === 'increase' ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {card.changeType === 'increase' ? '↑' : '↓'} {card.change}
              </span>
              <span className="text-gray-400 text-sm ml-2">Since last month</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalysisCard;
