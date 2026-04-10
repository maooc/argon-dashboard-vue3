import React, { useState } from 'react'
import { Card, Button } from 'antd'
import { Line } from 'react-chartjs-2'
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
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

interface GradientLineChartProps {
  title?: string
  subscription?: string
}

const GradientLineChart: React.FC<GradientLineChartProps> = ({ title = 'Overview', subscription = 'Sales value' }) => {
  const [data, setData] = useState([0, 20, 10, 30, 15, 40, 20, 60])

  const chartData = {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: ' Performance',
        tension: 0.4,
        pointRadius: 0,
        borderColor: 'rgb(94 114 228)',
        backgroundColor: 'rgba(23, 43, 77, 0.01)',
        borderWidth: 4,
        fill: true,
        data: data,
      },
    ],
  }

  const options = {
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
          color: 'rgb(136 152 170)',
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
          color: 'rgb(136 152 170)',
          font: {
            size: 12,
            family: 'Open Sans',
          },
          callback: function (value: number | string) {
            const numValue = typeof value === 'string' ? parseFloat(value) : value
            if (!(numValue % 10)) {
              return `$${numValue}k`
            }
          },
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            let label = context.dataset.label || ''
            if (label) {
              label += `: $${context.parsed.y}k`
            }
            return label
          },
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  }

  return (
    <div className="w-full">
      <Card className="bg-gradient-to-r from-default to-dark-100">
        <div className="flex flex-wrap items-center bg-transparent">
          <div className="max-w-full basis-0 grow">
            <h6 className="uppercase text-light tracking-0.625 mb-1">{title}</h6>
            <h2 className="text-white mb-0">{subscription}</h2>
          </div>
          <div className="max-w-full basis-0 grow">
            <div className="flex flex-nowrap mb-0 pl-0 justify-end gap-x-3">
              <Button
                type="primary"
                size="small"
                className="py-2 px-3 lg:h-9"
                onClick={() => setData([0, 20, 10, 30, 15, 40, 20, 60])}
              >
                <span className="hidden md:block font-medium text-sm px-2">Month</span>
                <span className="md:hidden font-medium text-sm">M</span>
              </Button>
              <Button
                className="py-2 px-3 lg:h-9"
                size="small"
                onClick={() => setData([0, 20, 5, 25, 10, 30, 15, 40])}
              >
                <span className="hidden md:block text-indigo-410 font-medium text-sm px-2">Week</span>
                <span className="md:hidden text-indigo-410 font-medium text-sm">W</span>
              </Button>
            </div>
          </div>
        </div>
        <div className="card-body bg-transparent" style={{ height: 350 }}>
          <Line data={chartData} options={options} />
        </div>
      </Card>
    </div>
  )
}

export default GradientLineChart
