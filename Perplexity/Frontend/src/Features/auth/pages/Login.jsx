import React from 'react'
import { Link } from 'react-router-dom'
import style from "../styles/Login.module.scss"

const Login = () => {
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

                    <form className={style.loginForm}>

                        <div className={style.formGroup}>
                            <label htmlFor="username">
                                Username
                            </label>

                            <input
                                type="text"
                                id="username"
                                placeholder="your_username"
                                required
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
                            />
                        </div>

                        <button type="submit">
                            Sign in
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
