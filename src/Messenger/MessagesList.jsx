import MessageItem from "./MessageItem"
import styles from "./MessagesList.module.css"

function MessagesList({ addCountLike, addCountDislike, messagesList }) {
  return (
    <div className={styles.messagesList}>
      {messagesList.map((message) => (
        <MessageItem
          key={message.id}
          {...message}
          countLike={message.countLike}
          countDislike={message.countDislike}
          addCountLike={addCountLike}
          addCountDislike={addCountDislike}
        />
      ))}
    </div>
  )
}

export default MessagesList
