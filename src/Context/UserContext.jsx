import React, { createContext, useState } from 'react'
import Products from '../../Data'
export const datacontext = createContext()

function UserContext({children}) {
 const [cart , setCart ] = useState(Products)
 const [input, setInput] = useState("")
 const [showcart , setShowcart] = useState(false)
    let data = {
         setCart, input,setInput, cart ,setShowcart, showcart
    }
  return (
    <datacontext.Provider value={data}>
        {children}

    </datacontext.Provider>
  )
}

export default UserContext