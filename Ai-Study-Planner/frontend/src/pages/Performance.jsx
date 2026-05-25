import { useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Performance() {
  const [subjects, setSubjects] = useState([])
  const [selectedSubject, setSelectedSubject] = useState('')
  const [score, setScore] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [topic, setTopic] = useState('')
  const [weakAreas, setWeakAreas] = useState('')

  // Fetch subjects on component mount
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await api.get('/core/subjects/')
        setSubjects(res.data)
        if (res.data.length > 0) {
          setSelectedSubject(res.data[0].id)
        }
      } catch (err) {
        console.error('Failed to fetch subjects', err)
        toast.error('Could not load subjects. Make sure you are logged in.')
      }
    }
    fetchSubjects()
  }, [])

  // Fetch weak areas (latest scores per subject)
  useEffect(() => {
    const fetchWeakAreas = async () => {
      try {
        const res = await api.get('/core/scores/')
        const scores = res.data
        const avgMap = {}
        scores.forEach(s => {
          if (!avgMap[s.subject]) avgMap[s.subject] = { sum: 0, count: 0 }
          avgMap[s.subject].sum += s.value
          avgMap[s.subject].count += 1
        })
        const weakList = Object.entries(avgMap)
          .map(([subId, data]) => ({ subId, avg: data.sum / data.count }))
          .filter(item => item.avg < 65)
          .map(item => {
            const sub = subjects.find(s => s.id == item.subId)
            return sub ? sub.name : 'Unknown'
          })
        setWeakAreas(weakList.join(', ') || 'No weak subjects! Keep going.')
      } catch (err) {
        console.error('Failed to fetch scores', err)
      }
    }
    fetchWeakAreas()
  }, [subjects])

  const updateScore = async () => {
    if (!selectedSubject || !score) {
      toast.error('Please select a subject and enter a score')
      return
    }
    try {
      await api.post('/core/scores/', {
        subject: selectedSubject,
        value: parseInt(score)
      })
      toast.success('Score updated!')
      setScore('')
      // Refresh weak areas after update
      const res = await api.get('/core/scores/')
      const scores = res.data
      const avgMap = {}
      scores.forEach(s => {
        if (!avgMap[s.subject]) avgMap[s.subject] = { sum: 0, count: 0 }
        avgMap[s.subject].sum += s.value
        avgMap[s.subject].count += 1
      })
      const weakList = Object.entries(avgMap)
        .map(([subId, data]) => ({ subId, avg: data.sum / data.count }))
        .filter(item => item.avg < 65)
        .map(item => {
          const sub = subjects.find(s => s.id == item.subId)
          return sub ? sub.name : 'Unknown'
        })
      setWeakAreas(weakList.join(', ') || 'No weak subjects! Keep going.')
    } catch (err) {
      toast.error('Failed to update score')
    }
  }

  const predict = async () => {
    if (!selectedSubject) return
    try {
      const subjectObj = subjects.find(s => s.id == selectedSubject)
      if (!subjectObj) return
      const res = await api.get(`/ai/predict/${subjectObj.name}/`)
      setPrediction(res.data.predicted_score)
    } catch (err) {
      toast.error('Prediction failed')
    }
  }

  const recommendTopic = async () => {
    try {
      const res = await api.get('/ai/recommend/')
      setTopic(res.data.recommended_topic)
    } catch (err) {
      toast.error('Recommendation failed')
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">AI Performance Analysis</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Update Subject Score</h2>
          <div className="space-y-3">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              {subjects.length === 0 ? (
                <option value="">No subjects found. Create via admin.</option>
              ) : (
                subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))
              )}
            </select>
            <input
              type="number"
              placeholder="Score (0-100)"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full border rounded-lg p-2"
              min="0"
              max="100"
            />
            <button
              onClick={updateScore}
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
            >
              Update Score
            </button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Weak Areas</h2>
          <p className="text-gray-700 bg-red-50 p-3 rounded-lg">{weakAreas}</p>
          <div className="mt-4">
            <button
              onClick={predict}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mr-3"
            >
              🤖 ML Score Prediction
            </button>
            {prediction !== null && (
              <span className="text-lg">Predicted: <strong>{prediction}%</strong></span>
            )}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow lg:col-span-2">
          <h2 className="text-xl font-semibold mb-3">Topic Recommendation Engine</h2>
          <button
            onClick={recommendTopic}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            📚 Get Next Topic
          </button>
          {topic && (
            <div className="mt-4 p-3 bg-purple-50 rounded-lg">
              <p className="text-purple-800">
                Based on your performance, focus on <strong>{topic}</strong> next.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}