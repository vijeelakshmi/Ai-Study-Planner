import { useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Planner() {
  const [dailyHours, setDailyHours] = useState(4)
  const [loading, setLoading] = useState(false)

  const generatePlan = async () => {
    setLoading(true)
    try {
      await api.post('/ai/plan/generate/', { daily_hours: dailyHours })
      toast.success('Weekly study plan generated! Check your tasks.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate plan')
    } finally {
      setLoading(false)
    }
  }

  const rescheduleMissed = async () => {
    try {
      await api.post('/ai/plan/reschedule/')
      toast.success('Missed tasks rescheduled to next days')
    } catch (err) {
      toast.error('Failed to reschedule')
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">AI Smart Planner</h1>
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <label className="block text-sm font-medium mb-2">Daily study hours</label>
        <input
          type="number"
          value={dailyHours}
          onChange={(e) => setDailyHours(Number(e.target.value))}
          className="border rounded-lg p-2 w-32 mb-4"
          min={1}
          max={12}
          step={0.5}
        />
        <div className="flex gap-3">
          <button
            onClick={generatePlan}
            disabled={loading}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? 'Generating...' : '✨ Generate Weekly Plan'}
          </button>
          <button
            onClick={rescheduleMissed}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
          >
            🔄 Auto-Reschedule Missed
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">How it works</h2>
        <p className="text-gray-600">
          The AI analyzes your subject scores and exam dates, then creates a balanced weekly plan.
          Weak subjects get more time. Missed tasks are automatically moved forward.
        </p>
      </div>
    </div>
  )
}