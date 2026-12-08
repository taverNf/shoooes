import { useContext, useState } from 'react'
import { AppUsersContext } from '../context/AppUsersContext'
import { User, ShoppingCart } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../images/logo.png'
import './Header.css'

export default function Header() {
  const { currentUser, handleLogout } = useContext(AppUsersContext)

  const navigate = useNavigate()

  const [showingOptions, setShowingOptions] = useState(false)

  const cartLength = currentUser ? currentUser.cart.items.length : null

  const cartButtonNavigation = currentUser ? '/cart' : '/login'

  function handleToggleOptions() {
    setShowingOptions(prev => !prev)
  }

  function handleCallLogout(user) {
    handleLogout(user)
    navigate('/')
  }

  return (
    <header id="header">
      <Link to={'/'} id="logoContainer">
        <img src={Logo} alt="Logo" id="logo" />
      </Link>

      <nav id="nav">
        <div id="buttonBox">
          <div id="cart">
            {cartLength > 0 && <p id="cartLength">{cartLength}</p>}
            <Link to={cartButtonNavigation}>
              <ShoppingCart strokeWidth={1.25} className="icon" />
            </Link>
          </div>

          {currentUser &&
              <div id="user" onClick={handleToggleOptions}>
                <p className="username">{currentUser.username}</p>
                <User strokeWidth={1.25} color={'#333'} className="icon" />
                {showingOptions &&
                  <div id="userOptions">
                    <button id="logout" onClick={handleCallLogout}>Sair</button>
                  </div>
                }
              </div>
          }
          {!currentUser && <Link id="login" to={'/login'}>Entrar</Link>}
        </div>
      </nav>
    </header>
  )
}
