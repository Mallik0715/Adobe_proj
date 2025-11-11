// 'use client'
// import { useEffect, useRef } from 'react'
// import Chart from 'chart.js/auto'

// export default function ChartCard({ data }: { data: any[] }) {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null)

//   useEffect(() => {
//     const ctx = canvasRef.current?.getContext('2d')
//     if (!ctx) return

//     const labels = data.map((d) => d.month)
//     const systolic = data.map((d) => d.blood_pressure.systolic.value)
//     const diastolic = data.map((d) => d.blood_pressure.diastolic.value)

//     const chart = new Chart(ctx, {
//       type: 'line',
//       data: {
//         labels,
//         datasets: [
//           {
//             label: 'Systolic',
//             data: systolic,
//             borderColor: '#E66FD2',
//             tension: 0.4,
//           },
//           {
//             label: 'Diastolic',
//             data: diastolic,
//             borderColor: '#8C6FE6',
//             tension: 0.4,
//           },
//         ],
//       },
//       options: {
//         plugins: { legend: { display: true, position: 'right' } },
//         responsive: true,
//         maintainAspectRatio: false,
//       },
//     })

//     return () => chart.destroy()
//   }, [data])

//   return (
//     <div className="card">
//       <div className="flex justify-between items-center mb-4">
//         <h3 className="font-bold text-lg">Blood Pressure</h3>
//         <span className="text-sm text-gray-500">Last 6 months</span>
//       </div>
//       <div className="h-64">
//         <canvas ref={canvasRef}></canvas>
//       </div>
//     </div>
//   )
// }



'use client'
import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

export default function ChartCard({ data }: { data: any[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx || !data?.length) return

    // Get last 6 months of data
    const lastSixMonths = data.slice(-6)

    const labels = lastSixMonths.map(d => `${d.month} ${d.year}`)
    const systolic = lastSixMonths.map(d => d.blood_pressure.systolic.value)
    const diastolic = lastSixMonths.map(d => d.blood_pressure.diastolic.value)

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Systolic',
            data: systolic,
            borderColor: '#E66FD2', // pink
            backgroundColor: 'rgba(230, 111, 210, 0.1)',
            pointBackgroundColor: '#E66FD2',
            pointBorderColor: '#fff',
            pointRadius: 6,
            pointHoverRadius: 8,
            tension: 0.4,
          },
          {
            label: 'Diastolic',
            data: diastolic,
            borderColor: '#8C6FE6', // purple
            backgroundColor: 'rgba(140, 111, 230, 0.1)',
            pointBackgroundColor: '#8C6FE6',
            pointBorderColor: '#fff',
            pointRadius: 6,
            pointHoverRadius: 8,
            tension: 0.4,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            display: true,
            position: 'right',
            labels: {
              usePointStyle: true,
              font: {
                size: 14,
              },
            },
          },
          tooltip: {
            mode: 'index',
            intersect: false,
          },
        },
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: false,
            max: 180,
            min: 60,
            grid: {
              color: 'rgba(0,0,0,0.05)',
            },
            ticks: {
              stepSize: 20,
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [data])

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">Blood Pressure</h3>
        <span className="text-sm text-gray-500">Last 6 months</span>
      </div>
      <div className="h-64">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  )
}