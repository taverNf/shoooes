import { PRODUCTS_DATA } from "../utils/data.js"
import Card from "./Card.jsx"
import './Products.css'

export default function Products({ searchFilter }) {
  const FILTERED_PRODUCTS = PRODUCTS_DATA.filter((product) => {
    if (!searchFilter) {return product}
    const isFilteredProduct =
      product.name.toLowerCase().includes(searchFilter.toLowerCase().trim()) ||
      product.brand.toLowerCase().includes(searchFilter.toLowerCase().trim()) ||
      product.colors.includes(searchFilter.toLowerCase().trim()) ||
      product.category.toLowerCase().includes(searchFilter.toLowerCase().trim())
    return isFilteredProduct
  })

  const filterClassName = FILTERED_PRODUCTS.length != PRODUCTS_DATA.length

  return (
    <section>
      <h2 id="pageTitle">Nossos tênis</h2>
      {searchFilter && 
        <p className="filterProps"><b>{FILTERED_PRODUCTS.length} produtos</b> com <b>"{searchFilter}"</b></p>
      }
      <ul className={filterClassName && 'searching'}>
        {FILTERED_PRODUCTS.map(product => <Card key={product.id} {...product} />)}
      </ul>
    </section>
  )
}