import { useState } from "react"
import ToDoList from "./ToDoList"
import ToDoForm from "./ToDoForm"

function ToDoManager() {
  const [tasksList, setTaskList] = useState([
    {
      id: 1,
      task: "Вивчити основи React Hooks",
      completed: false,
    },
    {
      id: 2,
      task: "Написати компонент SpeedTracker",
      completed: false,
    },
    {
      id: 3,
      task: "Налаштувати Git та завантажити проект на GitHub",
      completed: false,
    },
  ])
  function onComplete(id) {
    setTaskList((prevList) =>
      prevList.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    )
  }
  function onDelete(id) {
    setTaskList((prevList) => prevList.filter((task) => task.id !== id))
  }
  function onAdd(newTask) {
    setTaskList((prevList) => [
      ...prevList,
      { id: new Date().getTime(), task: newTask, completed: false },
    ])
  }
	//як варіант
	// function onClear() {
	// 	setTaskList([])
	// }
  return (
    <>
      <ToDoForm onAdd={onAdd} />
      <hr />
      <ToDoList
        tasksList={tasksList}
        onComplete={onComplete}
        onDelete={onDelete}
				setTaskList={setTaskList}
      />
    </>
  )
}

export default ToDoManager
