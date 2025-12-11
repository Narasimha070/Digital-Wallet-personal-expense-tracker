import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { IconWallet } from '@tabler/icons-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Home() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const result = await login(form.email, form.password)
      if (result.success) {
        toast.success('Welcome back! Logged in successfully.', {
          icon: '👋',
        })
        navigate('/dashboard', { replace: true })
      } else {
        setError(result.error || 'Invalid email or password')
        toast.error(result.error || 'Invalid email or password', {
          icon: '✕',
        })
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('Failed to login. Please try again.')
      toast.error('Failed to login. Please try again.', {
        icon: '✕',
      })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-10 lg:px-8">
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-1 text-xs font-semibold text-white">
              <IconWallet size={16} />
              DigitalWallet
            </span>
            <h1 className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              Track your expenses
            </h1>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Log in to track your income, spending, and savings.
            </p>
          </div>
          {error ? (
            <div className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          ) : null}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email Address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              Login
            </button>
          </form>
          <div className="mt-4 text-center text-xs text-slate-600 dark:text-slate-400">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

