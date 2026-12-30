"use client";

import type React from "react";
import { useState } from "react";
import { Upload } from "lucide-react";
import SuccessMessage from "@/components/success-message";

const availableSkills = ["C++", "Python", "C#", "Java", "SQL", "React"];

export default function EmployerAssessmentRequest() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setResumeName("");
    setSelectedSkills(["C++", "Python"]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-5">
        Employer Skill Assessment Request
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Candidate Name */}
        <div>
          <label className="block mb-1.5 text-sm">Candidate Name</label>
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

        {/* Candidate Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block mb-1.5 text-sm">Candidate Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm">Candidate Phone</label>
            <input
              type="tel"
              placeholder="Enter Phone No."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            />
          </div>
        </div>

        {/* Candidate ID & Upload Resume */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block mb-1.5 text-sm">Candidate ID</label>
            <div className="relative">
              <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#48caed]">
                <option>PAN Card</option>
                <option>Aadhar Card</option>
                <option>Voter ID</option>
                <option>Passport</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-1.5 text-sm">
              Upload Resume <span className="text-red-400">*</span>
            </label>
            <label className="w-full bg-[#333333] rounded px-4 py-2.5 text-white hover:bg-[#444444] flex items-center cursor-pointer transition-colors">
              <Upload className="w-4 h-4 mr-2 shrink-0" />
              <span className="truncate text-sm">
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
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-1.5 text-sm">Skills</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div className="relative">
              <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white appearance-none focus:outline-none">
                <option>Job Family</option>
                <option>IT</option>
                <option>Accounting</option>
                <option>Finance</option>
                <option>Law</option>
                <option>Pharmacy</option>
                <option>Architecture</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <div className="relative">
              <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white appearance-none focus:outline-none">
                <option>Skills Family</option>
                <option>Programming Languages</option>
                <option>Frameworks</option>
                <option>Databases</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-[#333333] rounded p-3 flex flex-wrap gap-2">
            {availableSkills.map((skill) => {
              const selected = selectedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selected
                      ? "bg-white text-black font-medium"
                      : "bg-gray-600 text-white hover:bg-gray-500"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block mb-1.5 text-sm">Cost Unit</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none">
              <option>HR</option>
              <option>Finance</option>
              <option>Operations</option>
            </select>
            <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none">
              <option>Talent Acquisition</option>
              <option>Recruitment</option>
              <option>Staffing</option>
            </select>
            <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none">
              <option>TA-BU1</option>
              <option>TA-BU2</option>
              <option>TA-BU3</option>
            </select>
          </div>
        </div>

        {/* Credit Cards */}
        <div>
          <label className="block mb-1.5 text-sm">Credit Cards</label>
          <select className="w-full bg-[#333333] rounded px-4 py-2.5 text-white focus:outline-none">
            <option>ICICI Card</option>
            <option>HDFC Card</option>
            <option>SBI Card</option>
            <option>Axis Card</option>
          </select>
        </div>

        {/* Authorization Text */}
        <p className="text-center text-xs sm:text-sm text-gray-200 pt-1">
          I authorize Delos Infosystems Private Limited to debit the credit card
          account stated above for US $40 as payment for conducting the skill
          assessment of specified job candidate.
        </p>

        {/* Submit / Reset Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button
            type="submit"
            className="px-10 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
          >
            Submit Request
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded bg-[#333333] text-white hover:bg-[#444444] font-medium"
          >
            Reset
          </button>
        </div>
      </form>

      <SuccessMessage
        isOpen={showSuccess}
        title="Thank You!"
        message={`Your assessment request${
          firstName ? ` for ${firstName} ${lastName}`.trimEnd() : ""
        } has been submitted successfully.`}
        buttonText="Done"
        onContinue={() => {
          setShowSuccess(false);
          handleReset();
        }}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
}
