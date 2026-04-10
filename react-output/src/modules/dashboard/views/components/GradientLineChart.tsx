import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface GradientLineChartProps {
  title?: string;
  subcription?: string;
}

const GradientLineChart = ({ title = 'Overview', subcription = 'Sales value' }: GradientLineChartProps) => {
  const [data, setData] = useState([0, 20, 10, 30, 15, 40, 20, 60]);

  const chartData = {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Performance',
        tension: 0.4,
        pointRadius: 0,
        borderColor: 'rgb(94, 114, 228)',
        backgroundColor: 'rgba(23, 43, 77, 0.01)',
        borderWidth: 4,
        fill: true,
        data: data,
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
      tooltip: {
        callbacks: {
          label: (context: any) => {
            let label = context.dataset.label || '';
            if (label) {
              label += `: $${context.parsed.y}k`;
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          drawBorder: false,
          display: false,
          drawOnChartArea: false,
          drawTicks: false,
        },
        ticks: {
          display: true,
          color: 'rgb(136, 152, 170)',
          padding: 20,
          font: {
            size: 12,
            family: 'Open Sans',
          },
        },
      },
      y: {
        grid: {
          drawBorder: false,
          display: true,
          drawOnChartArea: true,
          drawTicks: false,
          color: 'rgba(30, 35, 53, 1)',
          borderDash: [2, 2],
        },
        ticks: {
          display: true,
          padding: 10,
          color: 'rgb(136, 152, 170)',
          font: {
            size: 12,
            family: 'Open Sans',
          },
          callback: (value: string | number) => {
            if (typeof value === 'number' && !(value % 10)) {
              return `$${value}k`;
            }
            return '';
          },
        },
      },
    },
  };

  const changeDataChart = (newData: number[]) => {
    setData(newData);
  };

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-default to-dark-100 rounded-lg shadow-lg p-6">
        <div className="flex flex-wrap items-center bg-transparent mb-4">
          <div className="max-w-full basis-0 grow">
            <h6 className="uppercase text-light tracking-0.625 mb-1">{title}</h6>
            <h2 className="text-white mb-0">{subcription}</h2>
          </div>
          <div className="max-w-full basis-0 grow">
            <div className="flex flex-nowrap mb-0 pl-0 justify-end gap-x-3">
              <button
                onClick={() => changeDataChart([0, 20, 10, 30, 15, 40, 20, 60])}
                className="py-2 px-3 bg-indigo-410 text-white rounded text-sm font-medium hover:bg-indigo-500"
              >
                <span className="hidden md:block px-2">Month</span>
                <span className="md:hidden">M</span>
              </button>
              <button
                onClick={() => changeDataChart([0, 20, 5, 25, 10, 30, 15, 40])}
                className="py-2 px-3 bg-gray-600 text-indigo-410 rounded text-sm font-medium hover:bg-gray-500"
              >
                <span className="hidden md:block px-2">Week</span>
                <span className="md:hidden">W</span>
              </button>
            </div>
          </div>
        </div>
        <div className="bg-transparent" style={{ height: '350px' }}>
          <Line data={chartData} options={options as any} />
        </div>
      </div>
    </div>
  );
};

export default GradientLineChart;
