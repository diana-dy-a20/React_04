import styles from "./MessageItem.module.css"
function MessageItem({
  id,
  message,
  countLike,
  countDislike,
  addCountLike,
  addCountDislike,
}) {
  return (
    <div className={styles.messageItem}>
      <div className={styles.messageContent}>{message}</div>
      <div className={styles.messageActions}>
        <button
          className={styles.likeButton}
          onClick={() => addCountLike(id, countLike)}
        >
          <img style={{ width: "15px" }} src="./like.png" alt="icon like" />
          <span>{countLike}</span>
        </button>
        <button
          className={styles.dislikeButton}
          onClick={() => addCountDislike(id, countDislike)}
        >
          <img
            style={{ width: "15px" }}
            src="./dislike.png"
            alt="icon dislike"
          />
          <span>{countDislike}</span>
        </button>
      </div>
    </div>
  )
}

export default MessageItem
