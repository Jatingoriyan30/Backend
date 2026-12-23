import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import style from "../styles/Login.module.scss"
import { useAuth } from '../hook/useAuth'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const {handleLogin} = useAuth()

    const submitForm = async (e)=>{
        e.preventDefault()

        const payload = {
            email,
            password
        }
        await handleLogin(payload)

        navigate("/")


    }
  return (
   <>
       <div className={style.mainContainer}>

            <div className={style.sectionContainer}>

                {/* Left Section */}
                <section className={style.leftSection}>

                    <div className={style.brand}>
                        <div className={style.brandLogo}>P</div>
                        <h2>Perplexity</h2>
                    </div>

                    <div className={style.heroContent}>
                        <p className={style.heroSubtitle}>
                            WELCOME BACK
                        </p>

                        <h1>
                            Your curiosity,
                            your next discovery.
                        </h1>
                    </div>

                    <p className={style.leftFooter}>
                        Continue exploring ideas and finding answers.
                    </p>

                </section>

                {/* Right Section */}
                <section className={style.rightSection}>

                    <div className={style.brand}>
                        <div className={style.brandLogo}>P</div>
                        <h2>Perplexity</h2>
                    </div>

                    <div className={style.formHeader}>
                        <h1>Welcome back</h1>
                        <p>Sign in to continue your research.</p>
                    </div>

                    <form className={style.loginForm} onSubmit={submitForm}>

                        <div className={style.formGroup}>
                            <label htmlFor="email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email"
                                required
                                onChange={(e) => setEmail(e.target.value)}

                            />
                        </div>

                        <div className={style.formGroup}>
                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="password"
                                placeholder="At least 6 character"
                                required
                                minLength={6}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit">
                            Login
                        </button>

                    </form>

                    <p className={style.registerText}>
                        Don't have an account?
                        <Link to="/register"> Create account</Link>
                    </p>

                </section>

            </div>

        </div>
   </>
  )
}

export default Login
