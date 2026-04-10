import React from 'react'
import { Card } from 'antd'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const TotalBarChart: React.FC = () => {
  const chartData = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales',
        data: [25, 20, 30, 22, 17, 29],
        backgroundColor: 'rgb(251 99 64)',
        borderRadius: 5,
      },
    ],
  }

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
        },
      },
      y: {
        grid: {
          display: true,
          drawBorder: false,
          borderDash: [2, 2],
        },
      },
    },
  }

  return (
    <div className="w-full">
      <Card className="bg-gradient-to-r from-default to-dark-100 h-full">
        <div className="flex flex-wrap items-center bg-transparent">
          <div className="max-w-full basis-0 grow">
            <h6 className="uppercase text-light tracking-0.625 mb-1">Total orders</h6>
            <h2 className="text-white mb-0">4875</h2>
          </div>
        </div>
        <div className="card-body bg-transparent" style={{ height: 350 }}>
          <Bar data={chartData} options={options} />
        </div>
      </Card>
    </div>
  )
}

export default TotalBarChart
