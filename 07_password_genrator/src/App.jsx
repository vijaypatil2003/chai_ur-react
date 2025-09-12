import React from 'react'
import { useState, useCallback, useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength]= useState(6)
  const [numberallow,setnumberallow] = useState (false)
  const [charallow, setcharallow] = useState(false)
  const [Password, setpassword] =useState("")
  const passwordRef =useRef(null)

  const passwordGenrator = useCallback(()=>{
    let pass="";
    let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if (numberallow) str+= "1234567890"
    if (charallow) str+="!@#$%6&*()-=_+{}[]"
    for (let i=1;i<=length;i++){
      let char =Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    }
    setpassword(pass)
  }, [length,numberallow,charallow,setpassword]) 
  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(Password)
  },[Password])
  useEffect(()=>{passwordGenrator()},[length,numberallow, charallow,passwordGenrator])


  return (
    <> 
        <div className='w-full max-w-md mx-auto rounded-xl px-4 my-12 py-2 text-orange-500 bg-gray-700'>
          Password Gerator
            <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white text-black'>
                <input
                type='text'
                value={Password}
                className='outline-none w-full py-1 px-3'
                placeholder='Password'
                readOnly
                ref={passwordRef}/>
                <button onClick={copyPasswordToClipboard} className='outline-none bg-blue-600 text-white px-3 py-0.5 shrink-0'>Copy</button>
            </div>

            <div className='flex text-sm gap-x-2'>
              <div className='flex item-center gap-x-1'>
                  <input 
                  type="range"
                  min={6}
                  max={20}
                  value={length}
                  className='cursorp-pointer'
                  onChange={(e)=>{setlength(e.target.value)}}/>
                  <label htmlFor="length">Password Length</label>

              </div>

              <div className='flex item-center gap-x-1'>
                <input
                    type="checkbox"
                    defaultChecked={numberallow}
                    id="numberInput"
                    onChange={()=>{
                      setnumberallow((prev)=>!prev);
                    }}/> 
                <label>Number</label>
              </div>

              <div className='flex item-center gap-x-1'>
                <input
                    type="checkbox"
                    defaultChecked={charallow}
                    id="characterInput"
                    onChange={()=>{
                      setcharallow((prev)=>!prev);
                    }}/> 
                <label>Character</label>
              </div>

            </div>
        </div>
    </>
  )
}

export default App
