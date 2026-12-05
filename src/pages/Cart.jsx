import { useContext, useEffect, useState } from 'react'
import { AppUsersContext } from '../context/AppUsersContext'
import { PRODUCTS_DATA } from '../utils/data'
import CartCard from '../components/CartCard'
import Header from '../components/Header'
import './Cart.css'
import { Tag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { currentUser, handlePayCart } = useContext(AppUsersContext)
  const { cart } = currentUser
  const { items, totalPrice } = cart

  const navigate = useNavigate()

  useEffect(() => {
    if (totalPrice === 0) setTotalPriceDisplay((0).toFixed(2))
  }, [totalPrice])

  const [discountInputValue, setDiscountInputValue] = useState('')
  const [totalPriceDisplay, setTotalPriceDisplay] = useState(totalPrice.toFixed(2))

  const itemsData = []

  for (const item of items) {
    const itemData = PRODUCTS_DATA.find(i => i.id == item.id)
    if (itemData) {
      itemData.quantity = item.quantity
      itemData.color = item.color
      itemData.size = item.size
      itemData.totalPrice = item.totalPrice
      itemsData.push(itemData)
    }
  }

  let totalQuantity = 0

  for (const item of items) {
    const itemQuantity = item.quantity
    totalQuantity += itemQuantity
  }

  function handleApplyDiscount() {
    if (discountInputValue != 'app10') { alert('cupom não existente'); return }
    if (totalPriceDisplay != totalPrice) { alert('cupom já utilizado'); return }

    const discountedPrice = (totalPriceDisplay * 0.9).toFixed(2)
    setTotalPriceDisplay(discountedPrice)
    alert(`cupom utilizado! você garantiu 10% de desconto na sua compra`)
  }

  function handleBuy() {
    handlePayCart()
    navigate('/')
  }

  return (
    <>
      <Header />
      <main id="cartMain">
        <h2 id="pageTitle">Seu carrinho</h2>
        <section id="cartColumns">
          <div id="cartItems" className="cartColumn">
            {items && itemsData.map(item => <CartCard key={item.id} {...item} />)}
            {items.length === 0 && <p id="emptyCart">Carrinho vazio.</p>}
          </div>

          <div id="cartDetails" className="cartColumn">
            <h2 id="cartDetailsTitle">Resumo do pedido</h2>
            <h4 className="cartDetail">Total de itens: <span>{totalQuantity}</span></h4>
            <h4 className="cartDetail">Subtotal: <span>R$ {totalPrice.toFixed(2)}</span></h4>
            <h4 className="cartDetail">Desconto: <span>R$ {totalPriceDisplay != totalPrice ? (totalPrice * 0.1).toFixed(2) : (0).toFixed(2)}</span></h4>
            <hr />
            <h3 id="totalPrice">Preço total: <span>R$ {totalPriceDisplay}</span></h3>
            <div id="discount">
              <div id="inputBox">
                <Tag className="icon" strokeWidth={1.5} size={40} color={'#999'} />
                <input id="discountCode" type="text" placeholder="Cupom de desconto" maxLength={5} onChange={(e) => setDiscountInputValue(e.target.value)} value={discountInputValue} />
              </div>
              <button id="applyDiscount" onClick={handleApplyDiscount}>Aplicar</button>
            </div>
            <p id="discountCodeAvailable">Cupom disponível: <span>APP10</span></p>
            <button id="pay" onClick={handleBuy}>Finalizar compra</button>
          </div>
        </section>
      </main>
    </>
  )
}
