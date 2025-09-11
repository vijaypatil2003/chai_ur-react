import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  // let counter=7;
  let [counter, setCounter] = useState(5)


  const addValue=()=>{
    counter+=1
    // console.log(counter);
    setCounter(counter)
  }

  const subValue=()=>{
    counter-=1
    // console.log(counter);
    setCounter(counter)
  }
 
  return (
    <>
    <h1 className="title">Welcome to Counter Project</h1>
    <h2 className="counter-value">Counter Value : {counter}</h2>


    

    <div style={{ display: "flex", gap: "10px", justifyContent: "center", alignItems: "center" }}>
      <button className='green' onClick={addValue}>Add Value</button>
      <button className='red' onClick={subValue}>Remove Value</button>
    </div>

    <div className='info'>
      <br/>
      <br/>
      <h4 style={{display: "inline"}}> Made By Vijay</h4> 
      <a href='https://github.com/vijaypatil2003'> github</a>
      <a href='https://www.linkedin.com/in/vijaypatil0106/'> linkedIn</a>
    </div>
    </>
  )
}

export default App
