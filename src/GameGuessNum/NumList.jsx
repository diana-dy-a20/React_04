import NumItem from "./NumItem"
import styles from "./NumList.module.css"

function NumList({ numList }) {
  return (
    <div className={styles.numListContainer}>
      {numList.map((num) => (
        <NumItem key={num.id} {...num} isGuessed={num.isGuessed} />
      ))}
    </div>
  )
}

export default NumList
