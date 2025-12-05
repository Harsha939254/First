import { useState, useEffect, useContext } from 'react'
import Cookies from 'js-cookie'
import { ThreeDots } from 'react-loader-spinner'
import { SiYoutubegaming } from 'react-icons/si'
import { Link } from 'react-router-dom'

import Header from '../Header'
import SideBar from '../SideBar'
import DarkTheme from '../../context/DarkTheme'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

const GamingRoute = () => {
  const [statusState, setStatusState] = useState(apiStatusConstants.initial)
  const [videosList, setVideosList] = useState([])
  const { isDark } = useContext(DarkTheme)

  useEffect(() => {
    getGamingVideos()
  }, [])

  const getGamingVideos = async () => {
    setStatusState(apiStatusConstants.loading)
    const jwtToken = Cookies.get('jwtToken')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      method: 'GET',
      headers: { Authorization: `Bearer ${jwtToken}` },
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))
      setVideosList(updatedData)
      setStatusState(apiStatusConstants.success)
    } else {
      setStatusState(apiStatusConstants.failure)
    }
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots color="#3b82f6" height="50" width="50" />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-container">
      <img
        src={
          isDark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something went wrong</h1>
      <p>We are having some trouble to complete your request. Please try again.</p>
      <button className="retry-btn" onClick={getGamingVideos}>
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <div className="gaming-videos-container">
      <div className={`banner-container ${isDark ? 'dark-banner' : ''}`}>
        <div className="icon-wrapper">
          <SiYoutubegaming className="banner-icon" />
        </div>
        <h1>Gaming</h1>
      </div>
      <ul className="gaming-list">
        {videosList.map(each => (
          <li key={each.id} className="gaming-card">
            <Link to={`/videos/${each.id}`} className="gaming-link">
              <img
                src={each.thumbnailUrl}
                alt="video thumbnail"
                className="gaming-thumbnail"
              />
              <div className="gaming-details">
                <p className="gaming-title">{each.title}</p>
                <p className="gaming-views">{each.viewCount} Watching Worldwide</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderContent = () => {
    switch (statusState) {
      case apiStatusConstants.loading:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="page-main-container">
      <Header />
      <div className="page-sub-container">
        <SideBar />
        <div className={`page-content ${isDark ? 'dark-bg' : 'light-bg'}`}>
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default GamingRoute
