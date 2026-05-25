import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import api from '../services/api'
import { setTasks, addTask } from '../store/taskSlice'
import TaskCard from '../components/TaskCard'
import toast from 'react-hot-toast'

export default function Tasks() {
  const dispatch = useDispatch()
  const { tasks } = useSelector((state) => state.tasks)
  const [newTitle, setNewTitle] = useState('')
  const [newSubject, setNewSubject] = useState('')
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    // Load tasks
    api.get('/core/tasks/').then(res => dispatch(setTasks(res.data)))
    // Load subjects for dropdown
    api.get('/core/subjects/').then(res => setSubjects(res.data)).catch(() => {})
  }, [dispatch])

  const handleAdd = async () => {
    if (!newTitle.trim()) return
    try {
      const payload = {
        title: newTitle,
        due_date: new Date().toISOString().slice(0, 10),
      }
      if (newSubject) payload.subject = newSubject
      const res = await api.post('/core/tasks/', payload)
      dispatch(addTask(res.data))
      setNewTitle('')
      setNewSubject('')
      toast.success('Task added')
    } catch (err) {
      toast.error('Failed to add task')
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Task title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border rounded-lg p-2 flex-1 min-w-[200px]"
          />
          <select
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="border rounded-lg p-2"
          >
            <option value="">No subject</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button
            onClick={handleAdd}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            + Add Task
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center text-gray-500 py-10">No tasks yet. Create one or generate an AI plan.</div>
        ) : (
          tasks.map(task => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  )
}