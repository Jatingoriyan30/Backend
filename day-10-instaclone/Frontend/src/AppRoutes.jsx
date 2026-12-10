import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Features/auth/Pages/Login'
import Register from './Features/auth/Pages/Register'
import Feed from './Features/post/pages/Feed'
import Createpost from './Features/post/pages/Createpost'

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/' element={<Feed/>}/>
        <Route path='/createpost' element={<Createpost/>} />
      </Routes>
    </>
  )
}

export default AppRoutes
