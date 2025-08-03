import { useState } from "react"
import MessagesList from "./MessagesList"
import MessageForm from "./MessageForm"
import styles from "./MessengerManager.module.css"

function MessengerManager() {
  const [messagesList, setMessageList] = useState([])
  function onAdd(message) {
    setMessageList((prevList) => [
      ...prevList,
      {
        id: new Date().getTime(),
        message: message,
        countLike: 0,
        countDislike: 0,
      },
    ])
  }
  function addCountLike(id, count) {
    setMessageList((prevList) =>
      prevList.map((message) =>
        message.id === id ? { ...message, countLike: count + 1 } : message
      )
    )
  }
  function addCountDislike(id, count) {
    setMessageList((prevList) =>
      prevList.map((message) =>
        message.id === id ? { ...message, countDislike: count + 1 } : message
      )
    )
  }
  return (
    <div className={styles.messengerContainer}>
      <MessagesList
        addCountLike={addCountLike}
        addCountDislike={addCountDislike}
        messagesList={messagesList}
      />
      <MessageForm onAdd={onAdd} />
    </div>
  )
}

export default MessengerManager
