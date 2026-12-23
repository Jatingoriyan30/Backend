import React from 'react'
import { router } from './App.routes'
import { RouterProvider } from 'react-router-dom'
import { useAuth } from '../Features/auth/hook/useAuth'
import { useEffect } from 'react'


const App = () => {

  const auth = useAuth()

  useEffect(()=>{
    auth.handlegetMe()
  },[])

  
  return (
  <RouterProvider router={router}/>
   
  )
}

export default App
