import style from "../styles/Register.module.scss"
import { Link } from "react-router-dom"


const Register = () => {
    return (
        <>
            < main className={style.mainContainer}>
                <div className={style.sectionContainer}>
                    <section className={style.leftSection}>
                        <Link to="/" className={style.brand}>
                            <div className={style.brandLogo}>P</div>
                            <h2>Perplixity</h2>
                        </Link>
                        <div className={style.heroContent}>
                            <p className={style.heroSubtitle}>START EXPLORING</p>
                            <h1>Answers, context, and curiosity in one place.</h1>
                        </div>
                        <p className={style.leftFooter}>
                            Create an account and continue your research.
                        </p>

                    </section>

                    <section className={style.rightSection}>

                         <Link to="/" className={style.brand}>
                            <div className={style.brandLogo}>P</div>
                            <h2>Perplixity</h2>
                        </Link>

                        <div className={style.formHeader}>
                            <h1>Create account</h1>
                            <p>Join and start asking better question.</p>
                        </div>

                        <form className={style.registerForm}>
                            <div className={style.formGroup}>
                                <label htmlFor="username">Username</label>
                                <input type="text"
                                    id="username"
                                    placeholder="your username"
                                    required
                                />
                            </div>

                            <div className={style.formGroup}>
                                <label htmlFor="email">Email</label>
                                <input type="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className={style.formGroup}>
                                <label htmlFor="password">Password</label>
                                <input type="password"
                                    id="password"
                                    placeholder="At least 6 character"
                                    minLength={6}
                                    required

                                />
                            </div>

                            <button type="submit">Create account</button>

                        </form>

                        <p className={style.loginText}>
                            Already have an account?
                            <Link to="/login"> Sign in</Link>
                        </p>

                    </section>

                </div>
            </main>
        </>
    )
}

export default Register
