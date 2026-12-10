import React from 'react'
import ("../shared/Nav.scss")
import { useNavigate } from 'react-router-dom'

const Nav = () => {
    const navigate = useNavigate()
  return (
   <nav className='nav-bar'>
    <p>insta</p>
    <button onClick={()=>{navigate("/createpost")}} >new post</button>
   </nav>
  )
}

export default Nav
