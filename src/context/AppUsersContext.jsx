import { createContext, useEffect, useState } from 'react'
import { PRODUCTS_DATA } from '../utils/data.js'

export const AppUsersContext = createContext()

export const AppUsersProvider = ({ children }) => {
  const [appUsers, setAppUsers] = useState(JSON.parse(localStorage.getItem('appUsers')) || [])

  useEffect(() => {
    localStorage.setItem('appUsers', JSON.stringify(appUsers))
  }, [appUsers])

  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem('currentUser')) || null)
  /* 
    // exemplo do objeto currentUser:
    {
      id: 1,
      username: 'taverNf',
      email:'tavernf@gmail.com',
      password:'123456',
      cart: {
        items: [
        { id: 12, quantity: 4, color: "lilac", size: 36 },
        { id: 23, quantity: 7, color: "blue", size: 43 }
          ],
        totalPrice: 67.67
      }
      favorites: [ 28, 04 ] // id do produto
    }
  */

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser))
    if (currentUser) updateAppUsers()
  }, [currentUser])

  function updateAppUsers() {
    const currAppUsers = [...appUsers]
    const currUserIndex = currAppUsers.findIndex(user => user.id === currentUser.id)
    currAppUsers.splice(currUserIndex, 1)
    currAppUsers.push(currentUser)
    setAppUsers(currAppUsers)
  }

  function handleCreateUser(username, email, password) {
    if (!username.trim() || !email.trim() || !password.trim()) { alert("preencha todos os campos"); return }
    if (appUsers.find(user => user.email === email)) { alert(`o email "${email}" já possui uma conta cadastrada.`); return }
    if (appUsers.find(user => user.username === username)) { alert(`o username "${username}" já existe.`); return }

    const newUser = {
      id: appUsers.length + 1,
      username,
      email,
      password,
      cart: {
        items: [],
        totalPrice: 0,
      },
      favorites: [],
    }

    const updatedUsers = [...appUsers, newUser]

    alert('cadastro realizado com sucesso!')
    alert(`boas vindas, ${newUser.username}!`)

    setAppUsers(updatedUsers)
    setCurrentUser(newUser)

    console.log(updatedUsers)

    return true
  }

  function handleLogin(reqUser) {
    if (!reqUser.email || !reqUser.password){ alert('preencha todos os campos'); return }

    const userIndex = appUsers.findIndex(user => user.email === reqUser.email)

    if (userIndex === -1) { alert('conta nao existente'); return false }

    const newCurrentUser = appUsers[userIndex]

    if (newCurrentUser.password !== reqUser.password) { alert('senha incorreta'); return false }
    
    alert('login realizado com sucesso!')
    alert(`boas vindas, ${newCurrentUser.username}!`)

    setCurrentUser(newCurrentUser)

    return true
  }

  function handleLogout() {
    const confirmed = confirm("deseja sair sua conta?")
    if (confirmed) { alert(`até mais, ${currentUser.username}!`); setCurrentUser(null); location.reload(); return }
  }

  function handleAddToCart(reqProduct) {
    const { id, color, size, quantity } = reqProduct
    if (!id || !color || !size || !quantity) { alert('preencha todos os campos'); return }

    const productData = PRODUCTS_DATA.find(item => item.id === id)

    const currentCart = currentUser.cart

    const productDataPrice = productData.price * quantity
    const price = productDataPrice + currentCart.totalPrice
    const formatedPrice = Number(price.toFixed(2))

    const product = {...reqProduct, totalPrice: productDataPrice}

    alert('produto adicionado ao carrinho')
    
    setCurrentUser({ ...currentUser, cart: { items: [...currentCart.items, product], totalPrice: formatedPrice } })
  }

  function handleRemoveFromCart(productId) {
    const confirmRemove = confirm('deseja remover o item do carrinho?')
    if (!confirmRemove) return

    const productToRemove = currentUser.cart.items.find(item => item.id === productId)
    const productIndex = currentUser.cart.items.indexOf(productToRemove)
    
    const newCartItems = [...currentUser.cart.items]
    newCartItems.splice(productIndex, 1)
    
    const newTotalPrice = currentUser.cart.totalPrice - productToRemove.totalPrice

    setCurrentUser({ ...currentUser, cart: { items: newCartItems, totalPrice: newTotalPrice } })
  }

  function handlePayCart() {
    alert('compra realizada! agradecemos pela sua escolha e desejamos um bom uso do produto!')
    setCurrentUser({ ...currentUser, cart: { items: [], totalPrice: 0 } })
  }

  function handleFavoriteProduct(productId) {
    const currentFavorites = [...currentUser.favorites]

    if (currentFavorites.includes(productId)) {
      const productIndex = currentFavorites.indexOf(productId)
      currentFavorites.splice(productIndex, 1)
    } else {
      currentFavorites.push(productId)
    }

    setCurrentUser({ ...currentUser, favorites: currentFavorites })
  }

  return <AppUsersContext.Provider value={{ currentUser, appUsers, handleCreateUser, handleLogin, handleLogout, handleAddToCart, handleRemoveFromCart, handlePayCart, handleFavoriteProduct }} >{children}</AppUsersContext.Provider>
}
