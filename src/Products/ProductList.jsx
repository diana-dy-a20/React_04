import ProductItem from "./ProductItem"

function ProductList({ productsList }) {
  let content
  if (productsList.length)
    content = productsList.map((prod, index) => (
      <ProductItem key={index} {...prod} />
    ))
  else content = <h1>Список порожній</h1>

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
      }}
    >
      {content}
    </div>
  )
}

export default ProductList
