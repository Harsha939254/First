import { useContext } from 'react'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import { IoMoon } from 'react-icons/io5'
import { TiWeatherSunny } from 'react-icons/ti'

import DarkTheme from '../../context/DarkTheme'
import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const { isDark, onToggleIsDark } = useContext(DarkTheme)

  const onClickLoginButton = () => {
    Cookies.remove('jwtToken')
    navigate('/login', { replace: true })
  }

  return (
    <div className={isDark ? 'header-container dark' : 'header-container'}>
      <div className="logo-section">
        <img
          alt="website logo"
          src={
            isDark
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
          }
          className="logo"
        />
      </div>

      <div className="right-section">
        <button
          type="button"
          className="theme-btn"
          onClick={onToggleIsDark}
          data-testid="theme"
        >
          {isDark ? (
            <TiWeatherSunny className="color" size={25} />
          ) : (
            <IoMoon size={25} />
          )}
        </button>

        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
          alt="profile"
          className="profile"
        />

        <button
          onClick={onClickLoginButton}
          className="logout-btn"
          type="button"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Header

