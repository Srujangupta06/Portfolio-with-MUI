import {ThemeProvider} from '@mui/material/styles'
import React from 'react'
import Header from './components/Header'
import Home from './screens/Home/Home'
import theme from './Theme/theme'

const App = () => {
  return (
    <ThemeProvider theme={theme}>
    <Header/>
    <Home/>
    </ThemeProvider>
  )
}

export default App