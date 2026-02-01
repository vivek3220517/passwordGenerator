import { useState,useCallback, useEffect,useRef } from 'react'

import './App.css'

function App() {
  const [Lenght, setLenght] = useState(8)
  const [Number, setNumber] = useState(false)
  const [Character, setCharacter] = useState(false)
  const[password, setPassword] = useState('')

  const passwordGenerate = useCallback(()=>{
    let pass =""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+"
    if(!Character){
      str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    }
    if(!Number){
      str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
    }

    for (let i=1; i<=Lenght; i++){
      let CharIndex = Math.floor(Math.random()*str.length + 1);
        pass += str.charAt(CharIndex)
  }

  setPassword(pass)
} , [Lenght, Number, Character])


//i m just doing this to copy pass to clipboard
const PasswordRef = useRef(null);
const CopyPass = () => {
  window.navigator.clipboard.writeText(password);
  PasswordRef.current?.select();
}

  useEffect(passwordGenerate,[Lenght, Number, Character, passwordGenerate])



  return (
    <>
       <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-6 my-8 bg-yellow-500 text-white   ">
        <div>
          <input
          type="text"
          value={password}
          readOnly
          placeholder='PassWord'
          ref={PasswordRef}
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button  className='outline-none bg-slate-300 text-black px-3 py-2 rounded-lg'
          onClick={CopyPass}
          >Copy</button>
          </div>

          <div className='flex items-center gap-4'>  
            <input type="range" 
            min ={4}
            max ={20}
            value={Lenght}
            onChange={(e)=> setLenght(e.target.value)}
            className='w-full'
            />
            <label className='text-black' >length:{Lenght}</label>
          </div>
          
          <div className='flex items-center gap-4'>
            <input type="checkbox"
            checked={Character}
            onChange={()=> {setCharacter((prev)=>!prev)}}
            />
            <label className='text-black'>Include Special Characters</label>
          </div>

           <div className='flex items-center gap-4'>
            <input type="checkbox"
            checked={Number}
            onChange={()=> {setNumber((prev)=>!prev)}}
            />
            <label className='text-black'>Include Numbers</label>
          </div>
          
            </div>   
      
    </>
  )
}

export default App
