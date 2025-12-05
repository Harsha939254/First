import { Component } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import TrendingRoute from './components/TrendingRoute'
import GamingRoute from './components/GamingRoute'
import SavedVideos from './components/SavedVideos'
import VideoItem from './components/VideoItem'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import DarkTheme from './context/DarkTheme'

import './App.css'

class App extends Component {
  state = {
    isDark: false,
    savedList: [],
  }

  onToggleIsDark = () => {
    this.setState(prevState => ({ isDark: !prevState.isDark }))
  }

  onClickSaveButton = video => {
    const { savedList } = this.state
    const isPresent = savedList.find(each => each.id === video.id)
    if (isPresent) {
      this.setState(prevState => ({
        savedList: prevState.savedList.filter(each => each.id !== video.id),
      }))
    } else {
      this.setState(prevState => ({ savedList: [...prevState.savedList, video] }))
    }
  }

  render() {
    const { isDark, savedList } = this.state
    return (
      <DarkTheme.Provider
        value={{
          isDark,
          savedList,
          onToggleIsDark: this.onToggleIsDark,
          onClickSaveButton: this.onClickSaveButton,
        }}
      >
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/trending"
              element={
                <ProtectedRoute>
                  <TrendingRoute />
                </ProtectedRoute>
              }
            />
            <Route
              path="/gaming"
              element={
                <ProtectedRoute>
                  <GamingRoute />
                </ProtectedRoute>
              }
            />
            <Route
              path="/saved-videos"
              element={
                <ProtectedRoute>
                  <SavedVideos />
                </ProtectedRoute>
              }
            />
            <Route
              path="/videos/:id"
              element={
                <ProtectedRoute>
                  <VideoItem />
                </ProtectedRoute>
              }
            />
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/not-found" />} />
          </Routes>
        </BrowserRouter>
      </DarkTheme.Provider>
    )
  }
}

export default App
