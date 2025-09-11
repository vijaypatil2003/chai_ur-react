import React, { useState } from 'react';


function App() {

  const [color,setColor]=useState("pink")



  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor:color}}>
      <div className=' fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-2 bg-pink-300 px-3 py2 rounded-3xl p-2'>
            <button 
                onClick={()=>setColor("red")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"red"}}>click me</button>
            <button 
                onClick={()=>setColor("green")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"green"}}>click me</button>
            <button 
                onClick={()=>setColor("blue")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"blue"}}>click me</button>
            <button 
                onClick={()=>setColor("yellow")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"yellow"}}>click me</button>
            <button 
                onClick={()=>setColor("blue")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"blue"}}>click me</button>
            <button 
                onClick={()=>setColor("orange")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"orange"}}>click me</button>
            <button 
                onClick={()=>setColor("white")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"white"}}>click me</button>
            <button 
                onClick={()=>setColor("black")} className='outline-none  p-2.5 ml-2 rounded-full'
                style={{backgroundColor:"black"}}>click me</button>
            
        </div>
      </div>

    </div>
  )
}

export default App
