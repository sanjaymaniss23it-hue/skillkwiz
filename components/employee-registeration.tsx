"use client";

import type React from "react";
import { useState } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
  onBackToLogin?: () => void;
}

export default function EmployeeRegistration({
  onNext,
  onBackToLogin,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setEmailOtp("");
    setPhone("");
    setPhoneOtp("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-6">
        Employee Registration
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Fields */}
        <div>
          <label className="block mb-1.5 text-sm">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-full bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-1.5 text-sm">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-[#333333] rounded-l px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <button
              type="button"
              className="bg-[#2d5184] rounded-r px-4 py-2.5 text-sm text-white hover:bg-[#3a66a3] transition-colors shrink-0"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value)}
                className="w-40 bg-[#333333] rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-1.5 text-sm">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="flex-1 bg-[#333333] rounded-l px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
            <button
              type="button"
              className="bg-[#2d5184] rounded-r px-4 py-2.5 text-sm text-white hover:bg-[#3a66a3] transition-colors shrink-0"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                value={phoneOtp}
                onChange={(e) => setPhoneOtp(e.target.value)}
                className="w-40 bg-[#333333] rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
              />
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-1.5 text-sm">Upload Resume</label>
          <label className="w-full bg-[#333333] rounded px-4 py-2.5 text-white hover:bg-[#444444] flex items-center cursor-pointer transition-colors">
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">
              {resumeName || "Upload your Resume"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeName(e.target.files?.[0]?.name ?? "")
              }
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-3">
          <button
            type="submit"
            className="px-10 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded bg-[#333333] text-white hover:bg-[#444444] font-medium"
          >
            Reset
          </button>
        </div>

        {onBackToLogin && (
          <p className="text-center text-sm text-gray-200 pt-1">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onBackToLogin}
              className="text-[#f6c648] font-semibold hover:underline"
            >
              Sign In
            </button>
          </p>
        )}
      </form>
    </div>
  );
}
