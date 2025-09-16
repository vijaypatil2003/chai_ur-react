import React, { useEffect } from 'react'
import {useState } from 'react'
import './App.css'
import { ThemeProvider } from './context/Theme'
import ThemeButton from './Component/ThemeBotton'
import Card from './Component/Card'


function App() {
  const [themeMode, setThemeMode] = useState("light")

  const lightTheme =()=>{
    setThemeMode("light")
  }

  const darkTheme =()=>{
    setThemeMode("dark")
  }

  useEffect ( () =>{
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(themeMode)
  },[themeMode])

  return (
    <ThemeProvider value={{themeMode,darkTheme, lightTheme}}>
        <ThemeButton />
        <Card/>
    </ThemeProvider>
  )
}

export default App
