'use client'
import { useEffect, useState } from 'react'

export default function DiagnosticList({ diagnosticList }: { diagnosticList: any[] }) {
  const [visibleItems, setVisibleItems] = useState<any[]>([])

  useEffect(() => {
    if (diagnosticList && diagnosticList.length > 0) {
      // Show only first 3 items for now (you can add "Show All" later)
      setVisibleItems(diagnosticList.slice(0, 3))
    }
  }, [diagnosticList])

  if (!diagnosticList || diagnosticList.length === 0) {
    return <p className="text-gray-500 text-center py-4">No diagnostic data available.</p>
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h2 className="text-xl font-bold mb-4">Diagnostic List</h2>
      <div className="overflow-y-auto max-h-64">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-600">
              <th className="py-2 px-3 font-medium">Problem/Diagnosis</th>
              <th className="py-2 px-3 font-medium">Description</th>
              <th className="py-2 px-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item, index) => (
              <tr key={index} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-3">{item.name}</td>
                <td className="py-3 px-3 text-gray-700">{item.description}</td>
                <td className="py-3 px-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'Cured' ? 'bg-green-100 text-green-800' :
                    item.status === 'Under Observation' ? 'bg-yellow-100 text-yellow-800' :
                    item.status === 'Inactive' ? 'bg-blue-100 text-blue-800' :
                    item.status === 'Untreated' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}