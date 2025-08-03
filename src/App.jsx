import { useState } from "react"
import UserProfile from "./components/test1"
import ProductList from "./Products/ProductList"
import { products } from "./data/productsList"
import DataLoader from "./components/DataLoader"
import ToDoManager from "./ToDo/ToDoManager"
import MessengerManager from "./Messenger/MessengerManager"
import GameManager from "./GameGuessNum/GameManager"
const user = {
  name: "Ivan",
  age: 21,
  isActive: true,
}
const prod1 = {
  name: "Яблука",
  price: 50,
  image: " https://fruit-time.ua/images/products/5a/yabluko-fudzi.jpeg ",
}
function App() {
  return (
    <>
      {/* <UserProfile {...user} />
      <hr />
      <ProductList productsList={products} />
      <hr />
      <DataLoader url="https://jsonplaceholder.typicode.com/todos/1">
        {(data) => (
          <>
            <div>{data.id}</div>
            <div>{data.title}</div>
          </>
        )}
      </DataLoader>
			<hr />
			<ToDoManager/>
			<hr /> */}
			<MessengerManager/>
			<hr />
			<GameManager/>
    </>
  )
}

export default App
