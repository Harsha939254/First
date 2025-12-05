import React from 'react'
const DarkTheme = React.createContext({
  isDark: true,
  onToggleIsDark: () => {},
  onClickSaveButton: () => {},
  savedList: [],
})

export default DarkTheme
