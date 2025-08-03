import styles from "./NumItem.module.css"
function NumItem({ id, num, isGuessed }) {
  return (
    <div className={`${styles.numItem} ${isGuessed ? styles.guessed : ""}`}>
      {" "}
      {isGuessed ? (
        <span className={styles.revealedNum}>{num}</span>
      ) : (
        <span className={styles.hiddenSymbol}>?</span>
      )}
    </div>
  )
}

export default NumItem
