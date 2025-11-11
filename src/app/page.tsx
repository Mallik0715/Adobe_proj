// 'use client'
// import { useEffect, useState } from 'react'
// import ChartCard from '../../components/ChartCard'
// import Header from '../../components/Header'
// import InfoCard from '../../components/InfoCard'
// import PatientProfile from '../../components/PatientProfile'
// import Sidebar from '../../components/Sidebar'


// export default function Page() {
//   const [patient, setPatient] = useState<any | null>(null)
//   const [error, setError] = useState<string | null>(null)



// //   useEffect(() => {
// //   async function fetchData() {
// //     try {
// //       const res = await fetch('/api/patient')
// //       const raw = await res.json()

// //       console.log('Proxy response:', raw)

// //       if (!Array.isArray(raw)) {
// //         setError('Failed to fetch patient data from server.')
// //         return
// //       }

// //       const jessica = raw.find(
// //         (p: any) => (p.name || '').toLowerCase() === 'jessica taylor'
// //       )

// //       if (!jessica) {
// //         setError('Jessica Taylor not found.')
// //         return
// //       }

// //       setPatient(jessica)
// //     } catch (err) {
// //       console.error('Error fetching data:', err)
// //       setError('Failed to fetch patient data.')
// //     }
// //   }

// //   fetchData()
// // }, [])

// useEffect(() => {
//   async function fetchData() {
//     try {
//       const res = await fetch('/api/patient')
//       const raw = await res.json()

//       console.log('Full API response:', raw) // 🔹 Log full response

//       if (!Array.isArray(raw)) {
//         setError('Failed to fetch patient data from server.')
//         return
//       }

//       const jessica = raw.find(
//         (p: any) => (p.name || '').toLowerCase() === 'jessica taylor'
//       )

//       console.log('Found Jessica:', jessica) // 🔹 Log Jessica object

//       if (!jessica) {
//         setError('Jessica Taylor not found.')
//         return
//       }

//       // Optional: Add mock contact info if needed for UI
//       // jessica.phone = '(415) 555-0123'
//       // jessica.email = 'jessica.taylor@example.com'

//       setPatient(jessica)
//     } catch (err) {
//       console.error('Error fetching data:', err)
//       setError('Failed to fetch patient data.')
//     }
//   }

//   fetchData()
// }, [])

//   if (error) {
//     return (
//       <div className="flex items-center justify-center min-h-screen text-red-500 text-lg">
//         {error}
//       </div>
//     )
//   }

//   if (!patient) {
//     return (
//       <div className="flex items-center justify-center min-h-screen text-gray-600 text-lg">
//         Loading patient data...
//       </div>
//     )
//   }

//   const latest = patient.diagnosis_history?.at(-1)

//   return (
//     <div className="min-h-screen flex flex-col lg:flex-row gap-6 p-6">
//       <Sidebar />
//       <main className="flex-1">
//         <Header />
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
//           <div className="lg:col-span-2 space-y-6">
//             <ChartCard data={patient.diagnosis_history} />
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <InfoCard
//                 title="Respiratory Rate"
//                 value={`${latest.respiratory_rate.value} bpm`}
//                 status="Normal"
//                 icon="/respiratory rate.png"
//               />
//               <InfoCard
//                 title="Temperature"
//                 value={`${latest.temperature.value}°F`}
//                 status="Normal"
//                 icon="/temperature.png"
//               />
//               <InfoCard
//                 title="Heart Rate"
//                 value={`${latest.heart_rate.value} bpm`}
//                 status={latest.heart_rate.levels}
//                 icon="/HeartBPM.png"
//               />
//             </div>
//           </div>
//           <PatientProfile patient={patient} />
//         </div>
//       </main>
//     </div>
//   )
// }

'use client'
import { useEffect, useState } from 'react'
import ChartCard from '../../components/ChartCard'
import Header from '../../components/Header'
import InfoCard from '../../components/InfoCard'
import PatientProfile from '../../components/PatientProfile'
import Sidebar from '../../components/Sidebar'
import DiagnosticList from '../../components/DiagnosticList'

export default function Page() {
  const [patient, setPatient] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/patient')
        const raw = await res.json()

        if (!Array.isArray(raw)) {
          setError('Failed to fetch patient data from server.')
          return
        }

        const jessica = raw.find(
          (p: any) => (p.name || '').toLowerCase() === 'jessica taylor'
        )

        if (!jessica) {
          setError('Jessica Taylor not found.')
          return
        }

        setPatient(jessica)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to fetch patient data.')
      }
    }

    fetchData()
  }, [])

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500 text-lg">
        {error}
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600 text-lg">
        Loading patient data...
      </div>
    )
  }

  // Safely access latest diagnosis
  const diagnosisHistory = patient.diagnosis_history || []
  if (diagnosisHistory.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        No diagnosis history available.
      </div>
    )
  }

  const latest = diagnosisHistory[diagnosisHistory.length - 1]

  return (
    <div className="min-h-screen flex flex-col lg:flex-row gap-6 p-6">
      <Sidebar />
      <main className="flex-1">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <ChartCard data={diagnosisHistory} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InfoCard
                title="Respiratory Rate"
                value={`${latest.respiratory_rate?.value ?? 'N/A'} bpm`}
                status={latest.respiratory_rate?.levels ?? 'N/A'}
                icon="/respiratory rate.png"
              />
              <InfoCard
                title="Temperature"
                value={`${latest.temperature?.value ?? 'N/A'}°F`}
                status={latest.temperature?.levels ?? 'Normal'}
                icon="/temperature.png"
              />
              <InfoCard
                title="Heart Rate"
                value={`${latest.heart_rate?.value ?? 'N/A'} bpm`}
                status={latest.heart_rate?.levels ?? 'N/A'}
                icon="/HeartBPM.png"
              />
            </div>
            <DiagnosticList diagnosticList={patient.diagnostic_list || []} />
          </div>
          <PatientProfile patient={patient} />
        </div>
      </main>
    </div>
  )
}