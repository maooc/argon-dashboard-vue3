import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface TotalBarChartProps {
  title?: string;
  subcription?: string;
}

const TotalBarChart = ({ title = 'Performance', subcription = 'Total orders' }: TotalBarChartProps) => {
  const data = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales',
        data: [25, 20, 30, 22, 17, 29],
        backgroundColor: 'rgb(94, 114, 228)',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: 'rgb(136, 152, 170)',
        },
      },
      y: {
        grid: {
          color: 'rgba(30, 35, 53, 0.3)',
          borderDash: [2, 2],
        },
        ticks: {
          color: 'rgb(136, 152, 170)',
          callback: (value: string | number) => `${value}%`,
        },
      },
    },
  };

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-default to-dark-100 rounded-lg shadow-lg p-6">
        <div className="flex flex-wrap items-center bg-transparent mb-4">
          <div className="max-w-full basis-0 grow">
            <h6 className="uppercase text-light tracking-0.625 mb-1">{title}</h6>
            <h2 className="text-white mb-0">{subcription}</h2>
          </div>
        </div>
        <div className="bg-transparent" style={{ height: '350px' }}>
          <Bar data={data} options={options as any} />
        </div>
      </div>
    </div>
  );
};

export default TotalBarChart;
