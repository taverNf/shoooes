import { useState } from "react"
import { PRODUCTS_DATA } from "../utils/data.js"
import Card from "./Card.jsx"
import './Products.css'
import { Search, X } from "lucide-react"

export default function Products() {
  const [searchFilter, setSearchFilter] = useState('')
  const [searchText, setSearchText] = useState('')

  function handleSearch(search) {
    setSearchFilter(search)
  }

  function handleClearSearch() {
    setSearchText('')
    handleSearch('')
  }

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
      <nav id="filterBar">
        <h2 id="pageTitle">Nossos tênis</h2>
        <div id="searchBox">
          {searchFilter &&
            <X id="clearBtn" onClick={handleClearSearch} />
          }
          <input
            type="text"
            placeholder="Pesquise alguma coisa"
            id="searchInput"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            maxLength={20}
          />
          <Search
            color={'#fff'}
            className="icon"
            id="searchBtn"
            onClick={() => handleSearch(searchText)}
          />
        </div>
      </nav>

      {searchFilter && 
        <p className="filterProps"><b>{FILTERED_PRODUCTS.length} produtos</b> com <b>"{searchFilter}"</b></p>
      }
      <ul className={filterClassName && 'searching'}>
        {FILTERED_PRODUCTS.map(product => <Card key={product.id} {...product} />)}
      </ul>
    </section>
  )
}