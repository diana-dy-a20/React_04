import ToDoItem from "./ToDoItem"

function ToDoList({ tasksList, onComplete, onDelete, setTaskList }) {
  return (
    <div>
			<h1>Список задач</h1>
      {tasksList.map((task) => (
        <ToDoItem key={task.id} {...task} onComplete={onComplete} onDelete={onDelete}/>
      ))}
			<hr />
			<button onClick={()=>setTaskList([])}>Clear list</button>
    </div>
  )
}

export default ToDoList
