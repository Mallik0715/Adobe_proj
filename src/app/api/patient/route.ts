// import { NextResponse } from 'next/server'

// export async function GET() {
//   try {
//     const res = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
//       headers: {
//         Authorization: 'Basic Y29hbGl0aW9uOnNraWxscy10ZXN0', // coalition:skills-test
//         'Content-Type': 'application/json',
//       },
//     })

//     if (!res.ok) {
//       return NextResponse.json(
//         { error: true, message: `Upstream error: ${res.statusText}` },
//         { status: res.status }
//       )
//     }

//     const data = await res.json()
//     return NextResponse.json(data)
//   } catch (err) {
//     console.error('Proxy fetch error:', err)
//     return NextResponse.json({ error: true, message: 'Proxy failed' }, { status: 500 })
//   }
// }




// src/app/api/patient/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
      method: 'GET',
      headers: {
        'Authorization': 'Basic Y29hbGl0aW9uOnNraWxscy10ZXN0', // coalition:skills-test
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // always fetch fresh data
    })

    if (!response.ok) {
      console.error('External API error:', response.status, await response.text())
      return NextResponse.json(
        { error: 'Failed to fetch from Coalition API' },
        { status: response.status }
      )
    }

    const data = await response.json()

    // The API returns an ARRAY of patients
    console.log('Fetched', Array.isArray(data) ? data.length : 'NOT ARRAY', 'patients')

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Network error in API route:', error.message)
    return NextResponse.json({ error: 'Network error' }, { status: 500 })
  }
}