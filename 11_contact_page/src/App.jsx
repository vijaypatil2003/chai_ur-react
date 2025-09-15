import { useState } from 'react'
import './App.css'
import Navigation  from './Component/Navigation/Navigation'
import ContactHeader from './Component/Contact/ContactHeader'
// import Button from './Component/Button/Button'
import ContactForm  from './Component/ContactForm/ContactFOrm'

function App() {
  return (
    <>
    <Navigation/>      
    <ContactHeader/>
    {/* <Button/> */}
    <ContactForm/>
    </>
  )
}

export default App
