import { useState } from 'react'
import TaskCard from './TaskCard'

const columns = [
  { id: 'todo', title: 'A fazer' },
  { id: 'doing', title: 'Fazendo' },
  { id: 'done', title: 'Concluído' },
]

function TaskList({
  tasks,
  filter,
  onFilterChange,
  onToggleTask,
  onRemoveTask,
  onClearCompleted,
  onUpdateTaskColor,
  onUpdateTaskStatus,
  onMoveTask,
}) {
  const [draggedTaskId, setDraggedTaskId] = useState(null)

  const handleDragStart = (event, taskId) => {
    setDraggedTaskId(taskId)
    event.dataTransfer.effectAllowed = 'move'
  }

  const handleDrop = (event, status) => {
    event.preventDefault()
    if (!draggedTaskId) return

    onMoveTask(draggedTaskId, status)
    setDraggedTaskId(null)
  }

  return (
    <section className="task-panel">
      <div className="task-panel-head">
        <div>
          <p className="eyebrow">Quadro visual</p>
          <h2>Organização rápida</h2>
        </div>
        <div className="filters">
          {['all', 'pending', 'completed'].map((item) => (
            <button
              key={item}
              className={filter === item ? 'filter active' : 'filter'}
              onClick={() => onFilterChange(item)}
              type="button"
            >
              {item === 'all' && 'Todas'}
              {item === 'pending' && 'Pendentes'}
              {item === 'completed' && 'Concluídas'}
            </button>
          ))}
        </div>
      </div>

      <div className="kanban-board">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id)

          return (
            <div
              key={column.id}
              className="kanban-column"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, column.id)}
            >
              <div className="column-title">
                <h3>{column.title}</h3>
                <span>{columnTasks.length}</span>
              </div>

              <div className="column-cards">
                {columnTasks.length === 0 ? (
                  <div className="empty-column">Sem tarefas</div>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggleTask={onToggleTask}
                      onRemoveTask={onRemoveTask}
                      onUpdateTaskColor={onUpdateTaskColor}
                      onUpdateTaskStatus={onUpdateTaskStatus}
                      onDragStart={handleDragStart}
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="task-panel-footer">
        <span>Você decide o rumo da rotina.</span>
        <button type="button" onClick={onClearCompleted}>
          Limpar concluídas
        </button>
      </div>
    </section>
  )
}

export default TaskList
