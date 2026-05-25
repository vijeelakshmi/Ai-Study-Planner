import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import api from '../services/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/analytics/stats/')
        setStats(res.data)
      } catch (err) {
        console.error('Failed to load dashboard stats:', err)
      }
    }
    fetchStats()
  }, [])

  if (!stats) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading dashboard data...</div>
      </div>
    )
  }

  const completionPercent = stats.today_progress.total
    ? (stats.today_progress.completed / stats.today_progress.total) * 100
    : 0

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Welcome back, {user?.username || 'Guest'}!
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Today's Progress</h3>
          <p className="text-3xl font-bold">
            {stats.today_progress.completed}/{stats.today_progress.total}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Study Streak</h3>
          <p className="text-3xl font-bold">🔥 {stats.streak_days} days</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Weekly Study Time</h3>
          <p className="text-3xl font-bold">{stats.weekly_study_minutes} min</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Subject Performance</h2>
        {stats.subject_performance && stats.subject_performance.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.subject_performance}>
              <XAxis dataKey="subject__name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="avg_score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center text-gray-500 py-8">
            No subject scores yet. Go to Performance page to add some.
          </div>
        )}
      </div>
    </div>
  )
}