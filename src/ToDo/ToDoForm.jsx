import { useState } from "react"

function ToDoForm({ onAdd }) {
  const [task, setTask] = useState("")
  return (
    <div>
      <div>
        Task
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
      </div>
      <button
        onClick={() => {
          if (task.length) {
            onAdd(task)
            setTask("")
          }
        }}
      >
        Add task
      </button>
    </div>
  )
}

export default ToDoForm
