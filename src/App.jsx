import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "01234356789"
    if (charAllowed) str += "!@#$%^&*()_+"

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length  )
      pass += str.charAt(char)
    }
    setPassword(pass)

  }, [length, numberAllowed, charAllowed])


  const copyPasswordToClipBoard=()=>{
       navigator.clipboard.writeText(password)
       passwordRef.current?.select()
  }

  const passwordRef=useRef(null)

  //USE EFFECT HOOK....
  useEffect(() => {
      generatePassword()
  }, [length, numberAllowed, charAllowed])


  return (
    <>
      <div className='bg-black w-full h-screen flex justify-center '>
        <div id="container" className='bg-gray-600 h-[200px] w-[500px] flex flex-col items-center gap-3'>
          <h1 className='font-bold text-2xl'>PASSWORD GENERATOR</h1>

          <div>
            <input type="text" value={password} readOnly placeholder='password' className='bg-amber-50 w-[250px]' ref={passwordRef}/>
            <button className='bg-red-600 active:scale-75 duration-200' onClick={copyPasswordToClipBoard} >copy</button>
          </div>

          <div>
            <div>
              <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e) => setLength(Number(e.target.value))}  />
              <label htmlFor="length">length:{length}</label>
            </div>
            <div>
              <input type="checkbox" defaultChecked={numberAllowed} onChange={() => setNumberAllowed((prev) => !prev )} className='cursor-pointer' />
              <label htmlFor="length">number</label>
            </div>
            <div>
              <input type="checkbox" defaultChecked={charAllowed} onChange={() => setCharAllowed ((prev) => !prev) } className='cursor-pointer' />
              <label htmlFor="length">char</label>
            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
