import { useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'
import useTimer from '../hooks/useTimer'

export default function Pomodoro() {
  const { time, isActive, startTimer, pauseTimer, resetTimer } = useTimer(25 * 60)
  const [studyMinutes, setStudyMinutes] = useState(0)
  const [subjects, setSubjects] = useState([])
  const [selectedSubject, setSelectedSubject] = useState('')

  useEffect(() => {
    // Load subjects for logging
    api.get('/core/subjects/').then(res => {
      setSubjects(res.data)
      if (res.data.length) setSelectedSubject(res.data[0].id)
    }).catch(() => {})
    // Load total study minutes today
    api.get('/core/sessions/').then(res => {
      const total = res.data.reduce((sum, s) => sum + s.minutes, 0)
      setStudyMinutes(total)
    }).catch(() => {})
  }, [])

  const logSession = async () => {
    if (!selectedSubject) {
      toast.error('Please select a subject')
      return
    }
    try {
      await api.post('/core/sessions/', {
        subject: selectedSubject,
        minutes: 25
      })
      setStudyMinutes(prev => prev + 25)
      toast.success('25 minutes logged! +25 min to your progress')
    } catch (err) {
      toast.error('Failed to log session')
    }
  }

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pomodoro Timer</h1>
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <div className="text-7xl font-mono font-bold text-purple-600 mb-6">
          {formatTime(time)}
        </div>
        <div className="flex justify-center gap-3 mb-6">
          {!isActive ? (
            <button onClick={startTimer} className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600">
              ▶ Start
            </button>
          ) : (
            <button onClick={pauseTimer} className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600">
              ⏸ Pause
            </button>
          )}
          <button onClick={resetTimer} className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
            🔄 Reset
          </button>
        </div>
        <div className="border-t pt-4">
          <div className="flex gap-2 justify-center items-center mb-3">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="border rounded-lg p-2"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <button onClick={logSession} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              📝 Log 25 min
            </button>
          </div>
          <p className="text-gray-600">
            Today's total study: <strong>{studyMinutes} minutes</strong>
          </p>
        </div>
      </div>
    </div>
  )
}