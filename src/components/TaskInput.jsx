import { useEffect, useRef, useState } from 'react'

function TaskInput({ onAddTask }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!value.trim()) return

    onAddTask(value)
    setValue('')
    inputRef.current?.focus()
  }

  return (
    <form className="task-input-card" onSubmit={handleSubmit}>
      <label className="input-label" htmlFor="task-title">
        Nova tarefa
      </label>
      <div className="input-row">
        <input
          id="task-title"
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ex.: revisar demanda urgente"
          maxLength={90}
        />
        <button type="submit">Criar</button>
      </div>
    </form>
  )
}

export default TaskInput
