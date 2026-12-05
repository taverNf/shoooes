import { Trash } from 'lucide-react'
import './CartCard.css'
import { useState, useContext } from 'react'
import { AppUsersContext } from '../context/AppUsersContext'
import notFoundImage from '../images/img_notfound_cartcard.png'

export default function CartCard({ id, image, name, brand, quantity, color, size, totalPrice }) {
  const { handleRemoveFromCart } = useContext(AppUsersContext)
  const [imageSrc, setImageSrc] = useState(image || notFoundImage)

  return (
    <div id="cartCard">
      <img id="productImg" src={imageSrc} alt="Imagem do produto" onError={() => setImageSrc(notFoundImage)} />
      <div id="details">
        <h2 id="productName">{name}</h2>
        <h5 className="productDetails">Cor: <span>{color}</span></h5>
        <h5 className="productDetails">Tamanho: <span>{size}</span></h5>
        <h5 className="productDetails">Unidades: <span>{quantity}</span></h5>
      </div>
        <h2 id="price">R$ {totalPrice.toFixed(2).toString().replace('.', ',')}</h2>
      <button id="deleteProduct" onClick={() => handleRemoveFromCart(id)}><Trash size={24} color={'#de5050'} /></button>
    </div>
  )
}