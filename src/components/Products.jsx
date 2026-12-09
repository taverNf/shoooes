import { useContext, useState } from 'react'
import { PRODUCTS_DATA } from '../utils/data.js'
import Card from './Card.jsx'
import './Products.css'
import { Search, X } from 'lucide-react'
import { AppUsersContext } from '../context/AppUsersContext.jsx'

export default function Products() {
  const [searchFilter, setSearchFilter] = useState('')
  const [searchText, setSearchText] = useState('')
  const [sectionDisplayed, setSectionDisplayed] = useState('all')

  const { currentUser } = useContext(AppUsersContext)

  function handleSearch(search) {
    setSearchFilter(search)
  }

  function handleClearSearch() {
    setSearchText('')
    handleSearch('')
  }

  function handleSwitchSection(targetSection) {
    setSectionDisplayed(targetSection)
  }

  const favoritesLength = currentUser ? currentUser.favorites.length : 0

  const FILTERED_PRODUCTS = PRODUCTS_DATA.filter(product => {
    if (!searchFilter) {
      return product
    }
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
        <div id="leftInfo">
          <h2 id="pageTitle">Nossos tênis</h2>
          <div id="switchSectionBox">
            <button
              className={`switchSectionButton ${sectionDisplayed === 'all' && 'active'}`}
              onClick={() => handleSwitchSection('all')}
              disabled={FILTERED_PRODUCTS.length === 0}
            >
              Todos <span>{FILTERED_PRODUCTS.length}</span>
            </button>
            <button
              className={`switchSectionButton ${sectionDisplayed === 'favorites' ? 'active' : 'disabled'}`}
              onClick={() => handleSwitchSection('favorites')}
              disabled={favoritesLength === 0}
            >
              Favoritos <span>{favoritesLength}</span>
            </button>
          </div>
        </div>
        <div id="searchBox">
          {searchFilter && <X id="clearBtn" onClick={handleClearSearch} />}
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

      {searchFilter && (
        <p className="filterProps">
          <b>{FILTERED_PRODUCTS.length} produtos</b> com <b>"{searchFilter}"</b>
        </p>
      )}
      <ul className={filterClassName && 'searching'}>
        {FILTERED_PRODUCTS.map(product => (
          <Card key={product.id} {...product} />
        ))}
      </ul>
    </section>
  )
}
