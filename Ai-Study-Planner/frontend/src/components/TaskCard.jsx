import { useState } from 'react'
import api from '../services/api'
import { useDispatch } from 'react-redux'
import { updateTask, deleteTask } from '../store/taskSlice'
import toast from 'react-hot-toast'

export default function TaskCard({ task }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  const toggleComplete = async () => {
    const updated = { ...task, is_completed: !task.is_completed }
    await api.put(`/core/tasks/${task.id}/`, updated)
    dispatch(updateTask(updated))
    toast.success(task.is_completed ? 'Task marked incomplete' : 'Task completed!')
  }

  const handleEdit = async () => {
    if (isEditing) {
      const updated = { ...task, title: editedTitle }
      await api.put(`/core/tasks/${task.id}/`, updated)
      dispatch(updateTask(updated))
      toast.success('Task updated')
    }
    setIsEditing(!isEditing)
  }

  const handleDelete = async () => {
    await api.delete(`/core/tasks/${task.id}/`)
    dispatch(deleteTask(task.id))
    toast.success('Task deleted')
  }

  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center justify-between transition-all hover:shadow-md">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.is_completed}
          onChange={toggleComplete}
          className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
        />
        {isEditing ? (
          <input
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
            autoFocus
          />
        ) : (
          <span className={task.is_completed ? 'line-through text-gray-400' : 'text-gray-800'}>
            {task.title}
          </span>
        )}
        <span className="text-xs text-gray-500">{task.due_date}</span>
        {task.subject && (
          <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full">
            {task.subject.name || task.subject}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <button onClick={handleEdit} className="text-blue-500 hover:text-blue-700">
          {isEditing ? '💾' : '✏️'}
        </button>
        <button onClick={handleDelete} className="text-red-500 hover:text-red-700">
          🗑️
        </button>
      </div>
    </div>
  )
}