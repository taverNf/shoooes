import { Link } from 'react-router-dom'
import './Card.css'
import notFoundImage from '../images/img_notfound.png'
import { useContext, useState } from 'react'
import { Heart } from 'lucide-react'
import { AppUsersContext } from '../context/AppUsersContext'

export default function Card({ id, brand, name, price, salePrice, discountPercentage, isInStock, image }) {
  const { currentUser, handleFavoriteProduct } = useContext(AppUsersContext)

  const priceFormatado = salePrice
    ? salePrice.toString().replace('.', ',')
    : price.toString().replace('.', ',')

  const [imageSrc, setImageSrc] = useState(image || notFoundImage)

  const isFavorite = currentUser && currentUser.favorites.includes(id)

  function handleToggleFavorite() {
    if (!currentUser) {alert('entre em uma conta para favoritar esse produto')}
    handleFavoriteProduct(id)
  }

  return (
    <div id="card">
      <div id="imgContainer">
        <img
          src={imageSrc}
          alt={`Imagem do produto ${name}`}
          onError={() => setImageSrc(notFoundImage)}
          id="productImg"
        />
        {discountPercentage && <p id="discountPercentage">{discountPercentage}% OFF</p>}
      </div>

      <div id="productDetails">
        <div id="productTitle">
          <h3 id="brand">{brand}</h3>
          <h1 id="model">{name}</h1>
          {isInStock && 
            <h2 id="price">R$ {priceFormatado}</h2>
          }
        </div>

        <div id="productActions">
          {isInStock && (
            <>
              <Link to={`/produto/${id}`} id="seeMore">
                Ver produto
              </Link>
              <Heart id="favorite" strokeWidth={1.5} fill={isFavorite ? "#e7623e" : "#0000"} color={"#e7623e"} onClick={handleToggleFavorite} />
            </>
          )}
          {!isInStock && <p id="unavailable" className="outlined">Produto esgotado</p>}
        </div>
      </div>
    </div>
  )
}
