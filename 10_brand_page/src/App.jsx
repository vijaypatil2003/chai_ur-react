import { useState } from 'react'
import './App.css'
import Navigation from './component/Navigation'
import HeroSection from './component/HeroSection'

function App() {
  return (
    <>
        <div>
          <Navigation />
          <HeroSection />
        </div>
    </>
  )
}

export default App
