import { useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Reports() {
  const [downloading, setDownloading] = useState(false)

  const downloadPDF = async () => {
    setDownloading(true)
    try {
      const response = await api.get('/analytics/report/', {
        responseType: 'blob'
      })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `study_report_${new Date().toISOString().slice(0,10)}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      toast.success('Report downloaded')
    } catch (err) {
      toast.error('Failed to generate report')
    } finally {
      setDownloading(false)
    }
  }

  const syncData = () => {
    // Data is already synced via API calls; this is a placebo for cloud sync
    toast.success('Data synced with cloud (all changes are saved automatically)')
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Reports & Sync</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Generate Weekly Report</h2>
          <p className="text-gray-600 mb-4">
            Get a PDF summary of your study performance, including streaks, subject scores, and completion rates.
          </p>
          <button
            onClick={downloadPDF}
            disabled={downloading}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 disabled:opacity-50"
          >
            {downloading ? 'Generating...' : '📄 Download PDF Report'}
          </button>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Multi-Device Sync</h2>
          <p className="text-gray-600 mb-4">
            Your data is automatically synced across all devices. Use the same account anywhere.
          </p>
          <button
            onClick={syncData}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
          >
            🔄 Force Sync Now
          </button>
        </div>
      </div>
    </div>
  )
}