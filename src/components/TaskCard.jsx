function TaskCard({ task, onToggleTask, onRemoveTask, onUpdateTaskColor, onUpdateTaskStatus, onDragStart }) {
  const cardStyle = {
    borderColor: task.color,
    boxShadow: `0 0 0 1px ${task.color}22`,
  }

  return (
    <article
      className={`task-card ${task.completed ? 'completed' : ''}`}
      style={cardStyle}
      draggable
      onDragStart={(event) => onDragStart(event, task.id)}
    >
      <div className="task-head">
        <button
          className="check-button"
          onClick={() => onToggleTask(task.id)}
          type="button"
          aria-label={task.completed ? 'Marcar como pendente' : 'Marcar como concluída'}
        >
          {task.completed ? '✓' : '○'}
        </button>

        <button
          className="remove-button"
          onClick={() => onRemoveTask(task.id)}
          type="button"
          aria-label="Remover tarefa"
        >
          ✕
        </button>
      </div>

      <div className="task-content">
        <p className="task-title">{task.title}</p>
        <p className="task-meta">{task.completed ? 'Concluída' : 'Em andamento'}</p>
      </div>

      <div className="task-controls">
        <label className="control-group">
          <span>Cor</span>
          <select value={task.color} onChange={(event) => onUpdateTaskColor(task.id, event.target.value)}>
            <option value="#ff4d57">Vermelho</option>
            <option value="#ff8c42">Laranja</option>
            <option value="#ffcf4d">Amarelo</option>
            <option value="#2dd4bf">Turquesa</option>
            <option value="#60a5fa">Azul</option>
          </select>
        </label>

        <label className="control-group">
          <span>Status</span>
          <select value={task.status} onChange={(event) => onUpdateTaskStatus(task.id, event.target.value)}>
            <option value="todo">A fazer</option>
            <option value="doing">Fazendo</option>
            <option value="done">Concluído</option>
          </select>
        </label>
      </div>
    </article>
  )
}

export default TaskCard
