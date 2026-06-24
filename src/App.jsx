import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'

const STORAGE_KEY = 'kanban-taskboard'
const THEME_KEY = 'kanban-theme'

function normalizeTask(task) {
  return {
    id: task.id,
    title: task.title,
    completed: Boolean(task.completed),
    color: task.color || '#ff4d57',
    status: task.status || (task.completed ? 'done' : 'todo'),
  }
}

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return parsed.map(normalizeTask)
  })
  const [filter, setFilter] = useState('all')
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  const visibleTasks = useMemo(() => {
    if (filter === 'pending') return tasks.filter((task) => !task.completed)
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [filter, tasks])

  const addTask = (title) => {
    if (!title.trim()) return

    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        completed: false,
        color: '#ff4d57',
        status: 'todo',
      },
      ...currentTasks,
    ])
  }

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) return task

        const nextCompleted = !task.completed
        return {
          ...task,
          completed: nextCompleted,
          status: nextCompleted ? 'done' : 'todo',
        }
      }),
    )
  }

  const removeTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
  }

  const updateTaskColor = (taskId, color) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? { ...task, color } : task)),
    )
  }

  const updateTaskStatus = (taskId, status) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) return task

        return {
          ...task,
          status,
          completed: status === 'done',
        }
      }),
    )
  }

  const moveTask = (taskId, status) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? { ...task, status, completed: status === 'done' } : task)),
    )
  }

  const pendingCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className={`app-shell ${theme}`}>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
        pendingCount={pendingCount}
        completedCount={completedCount}
      />

      <main className="board-shell">
        <TaskInput onAddTask={addTask} />
        <TaskList
          tasks={visibleTasks}
          filter={filter}
          onFilterChange={setFilter}
          onToggleTask={toggleTask}
          onRemoveTask={removeTask}
          onClearCompleted={clearCompleted}
          onUpdateTaskColor={updateTaskColor}
          onUpdateTaskStatus={updateTaskStatus}
          onMoveTask={moveTask}
        />
      </main>
    </div>
  )
}

export default App
