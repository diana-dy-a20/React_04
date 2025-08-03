function ToDoItem({ id, task, completed, onComplete, onDelete }) {
  return (
    <div
      style={{ display: "flex", justifyContent: "space-between", gap: "30px" }}
    >
      <div>{task}</div>
      <div>{completed ? "Завершена" : "Не завершена"}</div>
      <div>
        <button onClick={() => onComplete(id)}>Complete</button>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </div>
  )
}

export default ToDoItem
