"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  onSignUp?: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  const handleSignUpClick = () => {
    if (onSignUp) {
      onSignUp(userType);
    } else {
      onLogin(userType);
    }
  };

  return (
    <div className="text-white">
      {/* Sign In / Sign Up Switcher */}
      <div className="grid grid-cols-2 rounded-lg bg-[#1d2d57] p-1 mb-5">
        <button
          type="button"
          className="py-2 text-sm font-semibold rounded-md bg-white text-[#00418d] shadow-sm"
        >
          Login
        </button>
        <button
          type="button"
          onClick={handleSignUpClick}
          className="py-2 text-sm font-semibold rounded-md text-white/90 hover:bg-white/10 transition-colors"
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-1">
        Login
      </h1>
      <p className="text-center text-gray-200 text-sm mb-6">
        Sign in to access your account
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-white text-sm font-medium transition-colors ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 ring-2 ring-[#48caed]"
                : "bg-gray-600/80 hover:bg-gray-600"
            }`}
          >
            <User className="w-4 h-4" /> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-white text-sm font-medium transition-colors ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 ring-2 ring-[#48caed]"
                : "bg-gray-600/80 hover:bg-gray-600"
            }`}
          >
            <User className="w-4 h-4" /> Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-1.5 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-4 h-4 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-1.5 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-4 h-4 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-gray-400" />
              ) : (
                <Eye className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password (dummy report/guide download) */}
        <div className="flex items-center justify-between text-sm">
          <a
            href="/sample-report.pdf"
            download="SkillKwiz-Sample-Report.pdf"
            className="text-blue-300 hover:text-blue-200 underline underline-offset-2"
          >
            Sample Report
          </a>
          <a
            href="/sample-report.pdf"
            download="SkillKwiz-Sample-Report.pdf"
            className="text-blue-300 hover:text-blue-200 hover:underline"
          >
            Forgot Password?
          </a>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium transition-opacity"
        >
          Login
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-2">
          <p className="text-gray-200 text-sm">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={handleSignUpClick}
              className="text-[#f6c648] font-semibold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
