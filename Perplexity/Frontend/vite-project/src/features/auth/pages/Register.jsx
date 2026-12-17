import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Register = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: "", email: "", password: "" })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value,
        }))
    }

    const handleSubmit = async (event) => {
        event.preventSubmit
    }

    return (
        <main className="min-h-screen bg-[#080808] px-4 py-10 text-white sm:px-6">
            <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center">
                <section className="grid w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#111111] shadow-2xl md:grid-cols-[1fr_1fr]">
                    <div className="hidden min-h-[580px] flex-col justify-between bg-[radial-gradient(circle_at_top_left,_#2c2c2c,_#171717_55%,_#0d0d0d)] p-10 md:flex">
                        <Link to="/" className="flex items-center gap-3 text-xl font-semibold">
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#111]">P</span>
                            Perplexity
                        </Link>
                        <div>
                            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">Start exploring</p>
                            <h2 className="max-w-md text-4xl font-medium leading-tight">
                                Answers, context, and curiosity in one place.
                            </h2>
                        </div>
                        <p className="text-sm text-zinc-500">Create an account and continue your research.</p>
                    </div>

                    <div className="flex min-h-[580px] items-center justify-center p-6 sm:p-10">
                        <form onSubmit={handleSubmit} className="w-full max-w-sm">
                            <Link to="/" className="mb-8 flex items-center gap-3 text-lg font-semibold md:hidden">
                                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#111]">P</span>
                                Perplexity
                            </Link>
                            <h1 className="text-3xl font-semibold">Create account</h1>
                            <p className="mt-2 text-sm text-zinc-400">Join and start asking better questions.</p>

                            {error && (
                                <p role="alert" className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                                    {error}
                                </p>
                            )}
                            {success && (
                                <p role="status" className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                                    {success}
                                </p>
                            )}

                            <label className="mt-7 block text-sm text-zinc-300" htmlFor="username">Username</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                minLength={3}
                                maxLength={30}
                                required
                                value={form.username}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 outline-none transition placeholder:text-zinc-600 focus:border-white/30"
                                placeholder="your_username"
                            />

                            <label className="mt-5 block text-sm text-zinc-300" htmlFor="email">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 outline-none transition placeholder:text-zinc-600 focus:border-white/30"
                                placeholder="you@example.com"
                            />

                            <label className="mt-5 block text-sm text-zinc-300" htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                minLength={6}
                                required
                                value={form.password}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 outline-none transition placeholder:text-zinc-600 focus:border-white/30"
                                placeholder="At least 6 characters"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="mt-6 w-full rounded-xl bg-white px-4 py-3.5 font-medium text-[#111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating account..." : "Create account"}
                            </button>

                            <p className="mt-6 text-center text-sm text-zinc-400">
                                Already have an account?{" "}
                                <Link to="/login" className="font-medium text-white hover:underline">
                                    Sign in
                                </Link>
                            </p>
                        </form>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Register