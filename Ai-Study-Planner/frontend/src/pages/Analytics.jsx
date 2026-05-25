import { useEffect, useState } from 'react'
import api from '../services/api'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts'

const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']

export default function Analytics() {
  const [stats, setStats] = useState(null)
  const [weeklyData, setWeeklyData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await api.get('/analytics/stats/')
        setStats(statsRes.data)
        // Mock weekly data – in production, fetch from a dedicated endpoint
        const mockWeekly = [
          { day: 'Mon', minutes: 45 }, { day: 'Tue', minutes: 60 },
          { day: 'Wed', minutes: 30 }, { day: 'Thu', minutes: 75 },
          { day: 'Fri', minutes: 50 }, { day: 'Sat', minutes: 90 }, { day: 'Sun', minutes: 40 }
        ]
        setWeeklyData(mockWeekly)
      } catch (err) {
        console.error(err)
      }
    }
    fetchData()
  }, [])

  if (!stats) return <div className="text-center py-10">Loading analytics...</div>

  // Prepare pie data from subject performance
  const pieData = stats.subject_performance.map(item => ({
    name: item.subject__name,
    value: item.avg_score
  }))

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Study Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Weekly Study Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="minutes" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Subject Performance Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-xl shadow lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Completion Overview</h2>
          <div className="flex justify-around items-center">
            <div className="text-center">
              <p className="text-gray-500">Overall Completion Rate</p>
              <p className="text-3xl font-bold text-purple-600">
                {stats.subject_performance.length
                  ? (stats.subject_performance.reduce((sum, s) => sum + s.avg_score, 0) / stats.subject_performance.length).toFixed(0)
                  : 0}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-500">Current Streak</p>
              <p className="text-3xl font-bold text-orange-500">🔥 {stats.streak_days}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500">Total Study (Week)</p>
              <p className="text-3xl font-bold text-green-500">{stats.weekly_study_minutes} min</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}