import { useEffect, useState } from "react"
import styles from "./GamerItem.module.css"

function GamerItem({
  numGamer,
  checkNum,
  activePlayer,
  enteredNum,
  numList,
  isAllGuessed,
}) {
  const [guessingNum, setGuessingNum] = useState("")
  const [isActiveInput, setIsActiveInput] = useState(false)
  const [colorBorder, setColorBorder] = useState("1px solid transparent")
  const [content, setContent] = useState("")
  useEffect(() => {
    console.log(333)
    if (activePlayer !== numGamer) {
      setIsActiveInput(true)
    } else {
      setIsActiveInput(false)
      enteredNum.forEach((num) => {
        if (parseInt(guessingNum) === num) {
          setIsActiveInput(true)
          setContent("Це число вже вводилось")
        } else {
          setIsActiveInput(false)
          setContent("")
        }
      })
    }
    if (isAllGuessed) {
      setIsActiveInput(true)
    }
    if (isAllGuessed && activePlayer !== numGamer)
      setColorBorder("1px solid red")
    else setColorBorder("1px solid transparent")
  }, [guessingNum, enteredNum, numGamer, numList, isAllGuessed])
  function handlerChange(e) {
    setGuessingNum(e.target.value)
  }
  const isActivePlayer = activePlayer === numGamer
  return (
    <div
      className={`${styles.gamerItem} ${
        isActivePlayer ? styles.activePlayer : ""
      }`}
      style={{ border: colorBorder }}
    >
      <h2 className={styles.playerTitle}>{`Гравець ${numGamer}`}</h2>
      <label className={styles.inputLabel}>
        Цифра
        <input
          type="number"
          value={guessingNum}
          onChange={handlerChange}
          className={styles.numInput}
        />
      </label>
      <button
        className={styles.guessButton}
        onClick={() => {
          if (guessingNum.length) {
            checkNum(parseInt(guessingNum))
            setGuessingNum("")
          }
        }}
        disabled={isActiveInput}
      >
        Зробити хід
      </button>
      <div className={styles.playerMessage}>{content}</div>
    </div>
  )
}

export default GamerItem
