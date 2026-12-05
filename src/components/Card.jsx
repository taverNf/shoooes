import { Link } from 'react-router-dom'
import './Card.css'
import notFoundImage from '../images/img_notfound.png'
import { useState } from 'react'

export default function Card({ id, brand, name, price, salePrice, isInStock, image }) {
  const priceFormatado = salePrice
    ? salePrice.toString().replace('.', ',')
    : price.toString().replace('.', ',')

  const [imageSrc, setImageSrc] = useState(image || notFoundImage)

  return (
    <div id="card">
      <img
        src={imageSrc}
        alt={`Imagem do produto ${name}`}
        onError={() => setImageSrc(notFoundImage)}
        id="productImg"
      />

      <div id="productDetails">
        <div id="productTitle">
          <h3 id="brand">{brand}</h3>
          <h1 id="model">{name}</h1>
        </div>

        <div id="productActions">
          {isInStock && (
            <>
              <p id="price" className={salePrice ? 'outlined sale' : 'outlined'}>R$ {priceFormatado}</p>
              <Link to={`/produto/${id}`} id="seeMore">
                Ver detalhes
              </Link>
            </>
          )}
          {!isInStock && <p id="unavailable" className="outlined">Produto sem estoque</p>}
        </div>
      </div>
    </div>
  )
}
