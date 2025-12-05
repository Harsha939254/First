import { useContext } from 'react'
import { HiFire } from 'react-icons/hi'
import { Link } from 'react-router-dom'

import Header from '../Header'
import SideBar from '../SideBar'
import DarkTheme from '../../context/DarkTheme'

import './index.css'

const SavedVideos = () => {
  const { savedList, isDark } = useContext(DarkTheme)

  const renderNoSavedVideosView = () => (
    <div className="no-saved-videos-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
        className="no-saved-videos-img"
      />
      <h1 className="no-saved-videos-heading">No saved videos found</h1>
      <p className="no-saved-videos-description">
        You can save your videos while watching them
      </p>
    </div>
  )

  const renderSavedVideosView = () => (
    <div className="saved-videos-container">
      <div className={`banner-container ${isDark ? 'dark-banner' : ''}`}>
        <div className="icon-wrapper">
          <HiFire className="banner-icon" />
        </div>
        <h1>Saved Videos</h1>
      </div>
      <ul className="saved-videos-list">
        {savedList.map(each => (
          <li key={each.id} className="video-card-horizontal">
            <Link to={`/videos/${each.id}`} className="video-link-horizontal">
              <img
                src={each.thumbnailUrl}
                alt="video thumbnail"
                className="thumbnail-horizontal"
              />
              <div className="video-details-horizontal">
                <p className="video-title">{each.title}</p>
                <p className="channel-name">{each.channel.name}</p>
                <div className="meta-data">
                  <p>{each.viewCount} views</p>
                  <p>• {each.publishedAt}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="page-main-container">
      <Header />
      <div className="page-sub-container">
        <SideBar />
        <div className={`page-content ${isDark ? 'dark-bg' : 'light-bg'}`}>
          {savedList.length > 0
            ? renderSavedVideosView()
            : renderNoSavedVideosView()}
        </div>
      </div>
    </div>
  )
}

export default SavedVideos
