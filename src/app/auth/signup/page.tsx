"use client"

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
      const response = await fetch("http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/auth/signup", {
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
        alert("Signup successful")
        console.log(data)
      } else {
        alert(data.message || "Signup failed")
      }
    } catch (error) {
      console.error(error)
      alert("Something went wrong")
    }
  }

  // Password strength indicators
  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)

  return (
    <div className="w-full max-w-md mx-auto my-10">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-6">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-white mb-2">Create an account</h1>
        <p className="text-gray-400 text-sm">Get started with your free account</p>
      </div>

      {/* Form Card */}
      <div className="bg-[#12121a] border border-gray-800 rounded-xl p-8">
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* ✅ Full Name (mapped internally to fname + lname) */}
          <div className="space-y-2">
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-300">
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
              className="w-full px-4 py-3 bg-[#1a1a24] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a24] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1a24] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-300">Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#1a1a24] border border-gray-700 rounded-lg text-white"
            />
            {confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-red-400">Passwords do not match</p>
            )}
          </div>

          {/* Terms */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={agreeToTerms}
              onChange={() => setAgreeToTerms(!agreeToTerms)}
            />
            <span className="text-sm text-gray-400">
              I agree to Terms & Privacy Policy
            </span>
          </div>

          {/* Submit */}
          <button className="w-full py-3 bg-indigo-600 rounded-lg text-white">
            Create account
          </button>
        </form>
      </div>

      <p className="text-center mt-6 text-gray-400 text-sm">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-indigo-400">
          Sign in
        </Link>
      </p>
    </div>
  )
}