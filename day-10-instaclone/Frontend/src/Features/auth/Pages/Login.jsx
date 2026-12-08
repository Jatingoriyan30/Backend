import { Link, useNavigate } from "react-router-dom"
import "../style/form.scss"
import { useAuth } from "../hooks/useAuth"
import { useState } from "react"


const Login = () => {

  const {user, loading, handleLogin} = useAuth()

  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()

    await handleLogin(username, password)

    navigate("/")

    
  }

  if(loading){
    return(
      <main>
        <h1>Loading...</h1>
      </main>
    )
  }
  return (
    <>
      <main>
        <div className="form-container">
          <h1>Login</h1>
          <form onSubmit={handleSubmit} >
            <input onInput={(e)=>{setusername(e.target.value)}}
            type="text" 
            name='username' 
            placeholder='Enter Username' />
            <input onInput={(e)=>{setpassword(e.target.value)}}
            type="password" 
            name='password' 
            placeholder='Enter Password' />
            <button type='submit'>Login</button>
          </form>
          <p>Don't have an account? <Link className="toggleauthform" to="/register">Create account</Link> </p>
        </div>
      </main>

    </>
  )
}

export default Login
