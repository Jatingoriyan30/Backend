import { useState } from "react"

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    function handleChange(event) {
        const { name, value } = event.target
        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-6 rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl"
            >
                <div>
                    <h1 className="text-3xl font-bold text-white">Sign in</h1>
                    <p className="mt-2 text-sm text-slate-400">Enter your email and password to continue.</p>
                </div>

                <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-300">
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                        className="w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 font-semibold text-white transition hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                    Sign in
                </button>
            </form>
        </main>
    )
}

export default Login