import { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MdHome } from 'react-icons/md'
import { FaFire } from 'react-icons/fa'
import { SiYoutubegaming } from 'react-icons/si'
import { RiSaveLine } from 'react-icons/ri'
import DarkTheme from '../../context/DarkTheme'
import './index.css'

const SideBar = () => {
  const { isDark } = useContext(DarkTheme)
  const location = useLocation()
  const path = location.pathname

  const getLinkClassName = linkPath => {
    return path === linkPath ? 'sidebar-item active' : 'sidebar-item'
  }

  return (
    <div className={isDark ? 'sidebar-container dark' : 'sidebar-container'}>
      <div className="menu-section">
        <Link to="/" className={getLinkClassName('/')}>
          <MdHome className="icon" />
          <p>Home</p>
        </Link>

        <Link to="/trending" className={getLinkClassName('/trending')}>
          <FaFire className="icon" />
          <p>Trending</p>
        </Link>

        <Link to="/gaming" className={getLinkClassName('/gaming')}>
          <SiYoutubegaming className="icon" />
          <p>Gaming</p>
        </Link>

        <Link to="/saved-videos" className={getLinkClassName('/saved-videos')}>
          <RiSaveLine className="icon" />
          <p>Saved Videos</p>
        </Link>
      </div>

      <div className="bottom-section">
        <p className="pp">CONTACT US</p>

        <div className="social-icons">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="facebook logo"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="twitter logo"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="linkedin logo"
          />
        </div>

        <p className="p">
          Enjoy! Now you can see your channels and <br />
          recommendations!
        </p>
      </div>
    </div>
  )
}

export default SideBar

