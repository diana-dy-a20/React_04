import { useState } from "react"
import styles from "./MessageForm.module.css"

function MessageForm({ onAdd }) {
  const [message, setMessage] = useState("")
  return (
    <div className={styles.messageForm}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Введіть повідомлення..."
        className={styles.messageInput}
      />
      <button
        onClick={() => {
          if (message.length) {
            onAdd(message)
            setMessage("")
          }
        }}
        className={styles.sendButton}
      >
        Відправити
      </button>
    </div>
  )
}

export default MessageForm
