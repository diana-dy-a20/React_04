import { useEffect, useState } from "react"
import GamerItem from "./GamerItem"
import NumList from "./NumList"
import styles from "./GameManager.module.css"

function GameManager() {
  const [numList, setNumList] = useState([
    {
      id: 1,
      num: Math.floor(Math.random() * 10),
      isGuessed: false,
    },
    {
      id: 2,
      num: Math.floor(Math.random() * 10),
      isGuessed: false,
    },
    {
      id: 3,
      num: Math.floor(Math.random() * 10),
      isGuessed: false,
    },
  ])
  const [enteredNum, setEnteredNum] = useState([])
  const [activePlayer, setActivePlayer] = useState(1)
  const [isAllGuessed, setIsAllGuessed] = useState(false)
  console.log(numList)
  const checkNum = (num) => {
    setEnteredNum((prevList) => [...prevList, num])
    setNumList((prevList) => {
      return prevList.map((numObj) => {
        if (num === numObj.num && !numObj.isGuessed) {
          return { ...numObj, isGuessed: true }
        }
        return numObj
      })
    })
    if (activePlayer === 1) setActivePlayer(2)
    else setActivePlayer(1)
  }
  useEffect(() => {
    if (numList.every((item) => item.isGuessed)) setIsAllGuessed(true)
  }, [numList])
  console.log(enteredNum)
  function newGame() {
    setEnteredNum([])
    setActivePlayer(1)
    setNumList((prevList) =>
      prevList.map((item) => ({
        ...item,
        num: Math.floor(Math.random() * 10),
        isGuessed: false,
      }))
    )
    setIsAllGuessed(false)
  }
  return (
    <div className={styles.gameContainer}>
      {" "}
      <h1 className={styles.gameTitle}>Вгадай Число!</h1>
      {isAllGuessed && (
        <div className={styles.gameOverMessage}>
          Вітаємо! Всі числа вгадано!
        </div>
      )}
      <div className={styles.gameBoard}>
        <div className={styles.numbersSection}>
          <NumList numList={numList} />
        </div>

        <div className={styles.playersSection}>
          <GamerItem
            numGamer={1}
            checkNum={checkNum}
            activePlayer={activePlayer}
            enteredNum={enteredNum}
            numList={numList}
            isAllGuessed={isAllGuessed}
          />
          <GamerItem
            numGamer={2}
            checkNum={checkNum}
            activePlayer={activePlayer}
            enteredNum={enteredNum}
            numList={numList}
            isAllGuessed={isAllGuessed}
          />
        </div>
      </div>
      <div className={styles.enteredNumbers}>
        <p className={styles.sectionTitle}>Введені числа:</p>
        <div className={styles.enteredNumbersList}>
          {enteredNum.length > 0 ? enteredNum.join(", ") : "Поки що немає"}
        </div>
      </div>
      <button onClick={newGame} className={styles.newGameButton}>
        Нова гра
      </button>
    </div>
  )
}

export default GameManager
