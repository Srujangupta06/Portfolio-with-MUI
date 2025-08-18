import {ThemeProvider} from '@mui/material/styles'
import React from 'react'
import Header from './components/Header'
import Home from './screens/Home/Home'
import theme from './Theme/theme'
import Footer from './components/Footer'

const App = () => {
  return (
    <ThemeProvider theme={theme}>
    <Header/>
    <Home/>
    <Footer/>
    </ThemeProvider>
  )
}

export default App