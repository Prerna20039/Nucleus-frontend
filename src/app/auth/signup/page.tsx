"use client"

import { API_URL } from "@/src/libs/api";
import { useState } from "react"
import Link from "next/link"

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // ✅ Updated states
  const [fname, setFname] = useState("")
  const [lname, setLname] = useState("")
  const [displayName, setDisplayName] = useState("")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!fname || !lname || !email || !password || !confirmPassword) {
      alert("Please fill in all required fields")
      return
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          fname,
          lname,
          displayName: displayName || fname,
          profile_img: null
        })
      })

      const data = await response.json()

      if (response.ok) {
      
        window.location.href = "/auth/login"
        console.log(data)
      } else {
        alert(data.message || "Signup failed")
      }
    } catch (error) {
      console.error(error)
      
    }
  }

  // Password strength indicators
  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)

  return (
    <div className="min-h-screen w-full bg-[#111111] flex items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md mx-auto">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-zinc-600 rounded-xl flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-2 text-center">
            Create an account
          </h1>
          <p className="text-zinc-500 text-sm text-center">Get started with your free account</p>
        </div>

        {/* Form Card */}
        <div className="bg-[#181818] border border-zinc-800 rounded-xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* ✅ Full Name (mapped internally to fname + lname) */}
            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-sm font-medium text-zinc-300">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={`${fname} ${lname}`.trim()}
                onChange={(e) => {
                  const value = e.target.value
                  const parts = value.split(" ")
                  setFname(parts[0] || "")
                  setLname(parts.slice(1).join(" ") || "")
                  setDisplayName(parts[0] || "")
                }}
                className="w-full px-4 py-3 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-zinc-300">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 hover:text-zinc-300 transition-colors"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {password && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <span className={`text-xs ${hasMinLength ? "text-emerald-400" : "text-zinc-500"}`}>
                    8+ characters
                  </span>
                  <span className={`text-xs ${hasUppercase ? "text-emerald-400" : "text-zinc-500"}`}>
                    Uppercase letter
                  </span>
                  <span className={`text-xs ${hasNumber ? "text-emerald-400" : "text-zinc-500"}`}>
                    Number
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-zinc-300">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 hover:text-zinc-300 transition-colors"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-400">Passwords do not match</p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setAgreeToTerms(!agreeToTerms)}
                className={`w-5 h-5 mt-0.5 rounded border flex items-center justify-center transition-all flex-shrink-0 ${
                  agreeToTerms ? "bg-zinc-600 border-indigo-600" : "border-zinc-600 bg-transparent"
                }`}
              >
                {agreeToTerms && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <span className="text-sm text-zinc-400">
                I agree to Terms &amp; Privacy Policy
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-zinc-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#181818]"
            >
              Create account
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-zinc-400 text-sm">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-white hover:text-indigo-300 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}