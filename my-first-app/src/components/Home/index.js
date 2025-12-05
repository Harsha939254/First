import {Component} from 'react'

import Header from '../Header'
import SideBar from '../SideBar'
import VideoItemDetailsRoute from '../VideoItemDetailsRoute'

import './index.css'

class Home extends Component {
  render() {
    return (
      <div className="homeContainer">
        <Header />
        <div className="homeSubContainer">
          <div className="homeSideBarContainer">
            <SideBar />
          </div>
          <div className="homeDisplay">
            <VideoItemDetailsRoute />
          </div>
        </div>
      </div>
    )
  }
}

export default Home
