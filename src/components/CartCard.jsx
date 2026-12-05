import { Trash } from 'lucide-react'
import './CartCard.css'
import { useContext } from 'react'
import { AppUsersContext } from '../context/AppUsersContext'

export default function CartCard({ id, image, name, brand, quantity, color, size, totalPrice }) {
  const { handleRemoveFromCart } = useContext(AppUsersContext)

  return (
    <div id="cartCard">
      <img id="productImg" src={image} alt="Imagem do produto" />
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