import { useState } from 'react'
import { heroSectionData } from '../assets/assets'
import {
  ArrowRightIcon,
  BikeIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const Login = () => {
  const [isLoginState, setIsLoginState] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      window.location.href = '/'
    }, 1000)
  }

  return (
    <div className="min-h-screen flex bg-[#0c2419]">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center overflow-hidden group">
        <img
          src={heroSectionData.hero_image}
          alt=""
          className="absolute inset-0 object-cover h-full w-full bg-center opacity-25 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c2419]/80 via-transparent to-[#0c2419]/60" />

        <div className="relative text-center px-12 transition-transform duration-500 group-hover:-translate-y-1">
          <h2 className="text-4xl font-semibold text-white mb-4 tracking-tight">
            Welcome back to ApniDukaan
          </h2>
          <p className="text-white/70 font-serif text-xl max-w-sm mx-auto">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#0c2419] text-white">
        <div className="w-full max-w-md">
          {/* Brand Logo */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
              <BikeIcon className="size-8 text-[#22c55e]" />
              <span className="text-2xl font-bold text-white tracking-tight">
                ApniDukaan
              </span>
            </Link>

            {/* Sign In / Create Account Pill Bar */}
            <div className="grid grid-cols-2 bg-white/[0.08] p-1 rounded-full mb-7 border border-white/10">
              <button
                type="button"
                onClick={() => setIsLoginState(true)}
                className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
                  isLoginState
                    ? 'bg-[#22c55e] text-white shadow-md shadow-[#22c55e]/20'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsLoginState(false)}
                className={`py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
                  !isLoginState
                    ? 'bg-[#22c55e] text-white shadow-md shadow-[#22c55e]/20'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Dynamic Heading */}
            <h1 className="text-2xl font-semibold text-white mb-1.5">
              {isLoginState ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-sm text-white/60">
              {isLoginState
                ? 'Sign in to ApniDukaan to continue shopping'
                : 'Join ApniDukaan and start shopping'}
            </p>
          </div>

          {/* Login / Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginState && (
              <label className="text-xs font-medium text-white/90 flex flex-col gap-1.5">
                Full Name
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/50" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/40 bg-white/[0.04] rounded-xl border border-white/15 focus:border-[#22c55e] focus:bg-white/[0.07] outline-none transition-all"
                  />
                </div>
              </label>
            )}

            <label className="text-xs font-medium text-white/90 flex flex-col gap-1.5">
              Email Address
              <div className="relative">
                <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/40 bg-white/[0.04] rounded-xl border border-white/15 focus:border-[#22c55e] focus:bg-white/[0.07] outline-none transition-all"
                />
              </div>
            </label>

            <label className="text-xs font-medium text-white/90 flex flex-col gap-1.5">
              Password
              <div className="relative">
                <LockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/50" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-3 text-sm text-white placeholder:text-white/40 bg-white/[0.04] rounded-xl border border-white/15 focus:border-[#22c55e] focus:bg-white/[0.07] outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOffIcon className="size-4" />
                  ) : (
                    <EyeIcon className="size-4" />
                  )}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-[#22c55e] hover:bg-[#16a34a] text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#22c55e]/20 transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                'Please wait...'
              ) : (
                <>
                  <span>{isLoginState ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRightIcon className="size-4" />
                </>
              )}
            </button>
          </form>

          {/* Bottom Switch Link */}
          <p className="text-center text-xs text-white/60 mt-6">
            {isLoginState ? "Don't have an account?" : 'Already have an account?'}
            <button
              type="button"
              onClick={() => setIsLoginState(!isLoginState)}
              className="text-[#22c55e] ml-1.5 font-semibold hover:underline cursor-pointer"
            >
              {isLoginState ? 'Create Account' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
