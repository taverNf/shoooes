import { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PRODUCTS_DATA } from '../utils/data'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import Header from '../components/Header'
import './ProductDetails.css'
import { AppUsersContext } from '../context/AppUsersContext'
import notFoundImage from '../images/img_notfound.png'

export default function ProductDetails() {
  // COLETAR DADOS DO PRODUTO
  const { id } = useParams()
  const product = PRODUCTS_DATA.find(item => item.id == id)

  // STATES
  const [productProperty, setProductProperty] = useState({
    id: product.id,
    quantity: 1,
    color: product.colors[0],
    size: null
  })

  const [imageSrc, setImageSrc] = useState(product.image || notFoundImage)
  
  // CONSTANTES
  const { currentUser, handleAddToCart, handleFavoriteProduct } = useContext(AppUsersContext)

  const isFavorite = currentUser && currentUser.favorites.includes(product.id)

  const stars = Array(Math.round(product.rating)).fill("#ffcc4a")
  const greyStars = Array(Math.round(5 - stars.length)).fill("#ccc")

  const formatedPrice = product.price.toString().replace(".", ",")
  const formatedSalePrice = product.salePrice && product.salePrice.toString().replace(".", ",")

  const installmentPrice = product.salePrice ? product.salePrice / 12 : product.price / 12
  const formatedInstallmentPrice = installmentPrice.toFixed(2).toString().replace(".", ",")

  // FUNÇÕES
  function handleSumQuantity() {
    if (productProperty.quantity === 10) return
    const newQuantity = productProperty.quantity++
    setProductProperty({...productProperty, newQuantity})
  }
  
  function handleSubQuantity() {
    if (productProperty.quantity === 1) return
    const newQuantity = productProperty.quantity--
    setProductProperty({ ...productProperty, newQuantity })
  }

  function checkColors(color) {
    if (color === "gum") {const newColor = "pink"; return newColor}
    if (color === "cream") {const newColor = "beige"; return newColor}
    return color
  }

  function handleChangeProperty(property, value) {
    if (property === 'color') { setProductProperty({ ...productProperty, color: value }); return }
    if (property === 'size') { setProductProperty({ ...productProperty, size: value }); return }
  }

  function handleClickAddToCart() {
    if (currentUser) { handleAddToCart(productProperty); return }
    if (!currentUser) { alert('entre em uma conta para continuar sua compra'); return }
  }

  function handleToggleFavorite() {
    handleFavoriteProduct(product.id)
  }

  // INTERFACE
  return (
    <>
      <Header />
      <main id="detailsMain">
        <section id="imgColumn">
          <div id="imgBox">
            <img src={imageSrc} alt={`Imagem do produto ${product.name}`} onError={() => setImageSrc(notFoundImage)} />
          </div>
        </section>

        <section id="detailsColumn">

          <h1>{product.name}</h1>
          <h3>{product.brand}</h3>

          <div id="rating">
            <div id="starsBox">
              {stars.map(star => <Star key={star} fill={star} strokeWidth={0} />)}
              {greyStars.map(star => <Star key={star} fill={star} strokeWidth={0} />)}
            </div>
            <p>{product.rating} | {product.reviewCount} avaliações</p>
          </div>

          <div id="priceBox">
            <div id="prices">
              {product.salePrice ? (
                <>
                  <h2 id="price">R$ {formatedSalePrice}</h2>
                  <h2 id="oldPrice">R$ {formatedPrice}</h2>
                </>
              ) : (
                <h2 id="price">R$ {formatedPrice}</h2>
              )}
            </div>

            <div id="priceDetails">
              <p id="paymentOptions">à vista no pix ou 12x de R$ {formatedInstallmentPrice} sem juros</p>
            </div>
          </div>

          <div id="colorsBox" className="detailsBox">
            <h4>Cores disponíveis:</h4>
            <ul id="colorList" className="detailsList">
              {product.colors.map(color => {
                const checkedColor = checkColors(color)

                return (
                  <li key={color} id="color" className={productProperty.color == color ? "detailsListItem active" : "detailsListItem"} onClick={() => handleChangeProperty('color', color)}>
                    <div id="ball" style={{ backgroundColor: checkedColor }}></div>
                    {color}
                  </li>
                )
              })}
            </ul>
          </div>

          <div id="sizesBox" className="detailsBox">
            <h4>Tamanhos disponíveis:</h4>
            <ul id="sizeList" className="detailsList">
              {product.sizes.map(size => <li key={size} id="size" className={productProperty.size == size ? "detailsListItem active" : "detailsListItem"} onClick={() => handleChangeProperty('size', size)}>{size}</li>)}
            </ul>
          </div>

          <div id="quantityBox">
            <h4>Quantidade:</h4>
            <div id="quantityCounter">
              <button className="quantityBtn" onClick={handleSubQuantity}>-</button>
              <p>{productProperty.quantity}</p>
              <button className="quantityBtn" onClick={handleSumQuantity}>+</button>
            </div>
          </div>

          <div id="actionsBox">
            <button id="addToCart" onClick={() => handleClickAddToCart()}><ShoppingCart color={"#fff"} /> Adicionar ao carrinho</button>
            <button id="favorite" className={isFavorite && 'active'} onClick={handleToggleFavorite}><Heart className="icon" fill={isFavorite ? '#333' : '#0000'} /> {isFavorite ? 'Remover dos favoritos' : 'Favoritar produto'}</button>
          </div>

        </section>
      </main>
    </>
  )
}
